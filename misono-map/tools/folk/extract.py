# FBX → npz。使い方: python extract.py 出力フォルダ a.fbx b.fbx ...
import bpy,sys,os
import numpy as np
M=np.array([[0,-1,0],[0,0,1],[-1,0,0]],float)   # Blender(前-y,上z) → 前+x,上+y
out=sys.argv[1]
for f in sys.argv[2:]:
    n=os.path.basename(f)[:-4]
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f,use_anim=False)
    arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; ms=[o for o in bpy.data.objects if o.type=='MESH']
    A=np.array(arm.matrix_world); bones=list(arm.data.bones); bi={b.name:i for i,b in enumerate(bones)}
    head=np.array([(A@np.array([*b.head_local,1]))[:3] for b in bones])@M.T
    rot=np.array([A[:3,:3]@np.array(b.matrix_local)[:3,:3] for b in bones]); rot/=np.linalg.norm(rot,axis=1,keepdims=True); rot=np.einsum('ij,njk->nik',M,rot)
    par=np.array([bi[b.parent.name] if b.parent else -1 for b in bones])
    assert len(ms)==1,ms
    o=ms[0]; m=o.data; W=np.array(o.matrix_world); m.calc_loop_triangles()
    P=np.empty(len(m.vertices)*3); m.vertices.foreach_get('co',P); P=(P.reshape(-1,3)@W[:3,:3].T+W[:3,3])@M.T
    N=np.empty(len(m.loops)*3); m.corner_normals.foreach_get('vector',N); N=N.reshape(-1,3)@np.linalg.inv(W[:3,:3]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12; N=N@M.T
    U=np.empty(len(m.loops)*2); m.uv_layers[0].data.foreach_get('uv',U); U=U.reshape(-1,2)
    T=np.array([t.loops[:] for t in m.loop_triangles]); V=np.array([l.vertex_index for l in m.loops]); mt=np.array([t.material_index for t in m.loop_triangles])
    w=np.zeros((len(P),len(bones)),np.float32); gi=[bi.get(g.name,-1) for g in o.vertex_groups]
    for v in m.vertices:
        for g in v.groups:
            if gi[g.group]>=0: w[v.index,gi[g.group]]+=g.weight
    w/=w.sum(1,keepdims=True)+1e-12
    np.savez_compressed(f'{out}/{n}.npz',P=P,N=N,U=U,T=T,V=V,mt=mt,w=w,bones=np.array([b.name.replace('Bip02','Bip01').replace('Bip01 ','') for b in bones]),par=par,head=head,rot=rot,mats=np.array([x.name for x in m.materials]))
    print('EX',n,len(P),len(T),[x.name for x in m.materials],'min',P.min(0).round(3),'max',P.max(0).round(3))
