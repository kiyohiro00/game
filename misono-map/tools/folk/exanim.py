# 動きのFBX → npz（骨ごとの向きと位置をコマごとに）。使い方: python exanim.py 出力フォルダ a.max.fbx b.max.fbx ...
import bpy,sys,os
import numpy as np
M=np.array([[0,-1,0],[0,0,1],[-1,0,0]],float)
out=sys.argv[1]
for f in sys.argv[2:]:
    n=os.path.basename(f).replace('.max.fbx','').replace(' ','_')
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f,automatic_bone_orientation=False)
    sc=bpy.context.scene; ob={o.name:o for o in bpy.data.objects}; arm=[o for o in ob.values() if o.type=='ARMATURE']
    if not arm: print('NOARM',n,list(ob)[:5]); continue
    arm=arm[0]; act=arm.animation_data.action; a,b=[int(round(x)) for x in act.frame_range]; bones=list(arm.pose.bones); R=[];H=[]
    for fr in range(a,b+1):
        sc.frame_set(fr); A=np.array(arm.matrix_world); m=np.array([A@np.array(p.matrix) for p in bones]); r=m[:,:3,:3]; r=r/np.linalg.norm(r,axis=1,keepdims=True); R.append(np.einsum('ij,njk->nik',M,r)); H.append(m[:,:3,3]@M.T)
    A=np.array(arm.matrix_world); rr=np.array([A[:3,:3]@np.array(p.bone.matrix_local)[:3,:3] for p in bones]); rr/=np.linalg.norm(rr,axis=1,keepdims=True)
    bi={p.name:i for i,p in enumerate(bones)}
    np.savez_compressed(f'{out}/{n}.npz',R=np.array(R),H=np.array(H),fps=sc.render.fps/sc.render.fps_base,rest=np.einsum('ij,njk->nik',M,rr),resth=np.array([(A@np.array([*p.bone.head_local,1]))[:3] for p in bones])@M.T,bones=np.array([p.name.replace('Bip02','Bip01').replace('Bip01 ','') for p in bones]),par=np.array([bi[p.parent.name] if p.parent else -1 for p in bones]))
    print('AN',n,'frames',b-a+1,'fps',sc.render.fps,'bones',len(bones),'pelvis',H[0][0].round(3),H[-1][0].round(3))
