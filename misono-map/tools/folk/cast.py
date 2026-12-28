# 配役表：どの体・髪・顔・動きを組み合わせて誰を作るか。座標は絵の (左,上,右,下) 0..1。左右対称の島は左側だけ書く
# 染める番号: 0=上着 1=ズボン・スカート 2=髪 3=差し色 / 'w'=白いシャツ 'k'=肌 's'=靴など、そのまま / 'x'=使わない
HM, HF = (0, .84, .235, 1, 'k'), (0, 0, .215, .27, 'k')
SHOE_M = [(.235, .69, .31, .87, 's'), (.2, .85, .4, 1, 's')]
BODY = {
    'Business_Male_02': dict(r=[HM, *SHOE_M, (.27, .12, .36, .31, 'w'), (.27, .42, .345, .61, 'w'), (.43, .42, .57, .575, 'w'), (.36, .86, .512, .93, 3), (.5, .93, .6, 1, 3), (0, .03, .28, .44, 1)]),
    'Business_Male_06': dict(r=[HM, *SHOE_M, (0, 0, .28, .445, 1)], con={0: .9, 1: .8}),
    'Male_Adult_08': dict(r=[(0, .725, .24, 1, 'k'), *SHOE_M, (0, 0, .28, .44, 1), (.43, .87, .57, 1, 'w')]),
    'Male_Adult_09': dict(side='R', r=[*SHOE_M, (0, 0, .28, .44, 1)], patch=[((.42, .52, .59, .67), (.42, .13)), ((.49, .7, .64, .84), (.34, .13))], sat={1: .8}),
    'Male_Adult_06': dict(r=[(.72, .44, 1, .85, 0), (0, .72, .235, 1, 'k'), *SHOE_M, (0, .06, .275, .46, 1), (.48, .9, .6, 1, 'x')], patch=[((.58, .79, .64, .835), (.42, .75)), ((.03, .803, .222, .855), (.03, .725))], sat={1: .8}),
    'Male_Adult_05': dict(r=[HM, (0, .74, .06, .83, 's'), *SHOE_M, (0, .02, .28, .43, 1), (0, .44, .27, .83, 3), (.36, .49, .64, .86, 3), (.3, .74, .7, .95, 's'), (.3, .09, .39, .5, 's'), (.45, .43, .56, .5, 's')]),
    'Sports_Male_04': dict(r=[*SHOE_M, (0, .02, .28, .195, 1), (0, .195, .28, .43, 'k'), (0, .43, .28, .47, 's')]),
    'Business_Female_03': dict(r=[(.18, 0, .305, .2, 's'), HF, (0, .88, .095, .99, 's'), (.13, .16, .3, .29, 'k'), (.5, .9, .7, 1, 'x'), (0, .5, .305, .705, 1), (0, .705, .31, 1, 'k'), (.47, .465, .53, .52, 'k'), (.42, .42, .58, .64, 3), (.37, .015, .63, .065, 3), (.38, .68, .62, .78, 3)]),
    'Female_Adult_17': dict(r=[(.225, 0, .31, .17, 's'), (.145, .13, .31, .28, 's'), HF, (0, .27, .283, .5, 'k'), (0, .55, .31, 1, 1), (.42, .44, .58, .535, 'k'), (.33, .87, .54, 1, 'x')], sat={1: .8}),
    'Female_Adult_09': dict(r=[(.225, 0, .31, .16, 's'), (.145, .13, .31, .28, 's'), (0, .19, .1, .24, 's'), HF, (.31, .1, .37, .29, 'w'), (.45, .66, .55, .93, 'w'), (.35, .905, .64, .98, 'w'), (.46, .45, .54, .54, 'k'), (0, .5, .306, 1, 1), (.28, .9, .36, 1, 'x')]),
    'Female_Adult_14': dict(r=[(.195, 0, .3, .155, 's'), (.145, .11, .305, .28, 's'), HF, (.43, .43, .57, .54, 3), (.34, .78, .432, .955, 3), (0, .56, .31, 1, 1), (.35, .96, .43, 1, 'x')]),
    'Female_Adult_02': dict(r=[(.15, 0, .32, .3, 'x'), HF, (0, .29, .052, .5, 'w'), (.42, .36, .58, .56, 'w'), (.32, .77, .68, .87, 'w'), (.29, .87, .71, 1, 's'), (0, .52, .31, .757, 1), (0, .75, .31, 1, 'x')], con={1: .3}, pleat=.0196),
    'Female_Adult_12': dict(r=[(.17, 0, .34, .13, 's'), (.14, .1, .34, .245, 's'), (.14, .235, .28, .29, 'k'), (0, .765, .31, 1, 'k'), (0, 0, 1, 1, 'x')]),
    'Business_Female_02': dict(r=[(.145, 0, .31, .28, 's'), HF, (0, .53, .305, 1, 1), (.42, .43, .58, .63, 3), (.37, .79, .63, .86, 3), (.49, .62, .56, .77, 's'), (0, .49, .035, .66, 's')]),
    'Male_Child_01': dict(r=[HM, *SHOE_M, (0, 0, .28, .44, 1)], patch=[((.42, .53, .61, .71), (.42, .13))], sat={1: .8}),
    'Female_Child_01': dict(r=[(.225, 0, .31, .16, 's'), (.145, .13, .31, .29, 's'), HF, (0, .27, .31, .5, 3), (0, .57, .31, 1, 1)], patch=[((.55, .695, .63, .75), (.42, .75))], sat={1: .8}),
}
SKIN = dict(m=(198, 151, 122), f=(212, 169, 143), c=(214, 171, 144))
# 髪型ごとの癖。ear=0: 髪が耳をおおう / brow: 前髪が下りている高さ / mode: 髪の見分け方
HAIR = {'Business_Female_03': dict(ear=0, brow=.262), 'Female_Adult_03': dict(ear=0, brow=.215, tail=[(.33, .62, 1, 1, 'd'), (.1, .63, .32, .86, 'd')]), 'Female_Adult_05': dict(ear=0), 'Female_Adult_08': dict(ear=0, tail=[(.33, .62, 1, 1, 'd'), (.1, .63, .32, .86, 'd')]), 'Female_Adult_12': dict(brow=.255, tail=[(.48, .66, 1, 1, 'd')], drop=[(.29, .73, .45, .94)], patch=[((.155, .358, .226, .468), (.27, .45)), ((.241, .383, .270, .417), (.30, .45)), ((.730, .383, .759, .417), (.30, .45))]), 'Female_Adult_14': dict(ear=0, brow=.2, tail=[(.6, .8, 1, 1)]),
        'Male_Adult_01': dict(brow=.21), 'Male_Adult_03': dict(line=[(.30, .33), (.30, .28), (.315, .21), (.35, .16), (.39, .135), (.45, .115), (.5, .108), (.56, .115), (.62, .13), (.65, .17), (.66, .22), (.68, .28), (.70, .33)]), 'Female_Child_01': dict(line=[(.22, .345), (.27, .33), (.31, .305), (.35, .268), (.39, .228), (.43, .192), (.47, .167), (.52, .15), (.57, .162), (.62, .20), (.66, .255), (.70, .305), (.77, .34)], tl=[(.53, .88), (.56, .845), (.60, .79), (.66, .745), (.74, .70), (.80, .645), (1, .60)])}
TOTE = dict(size=(.30, .25, .08), tiles=('tote', 'web', 'tote'), rgh=.6)   # 斜めがけの布鞄
ECO = dict(size=(.34, .33, .13), tiles=('tote', 'side2', 'tote', 'dark'), handle=.17, rgh=.85, taper=-.08, p=5)   # 買い物袋
# hair: 頭(髪型)のもと / face: 混ぜる顔 [(名前, 割合)] / age: しわの強さ / h: 身長(m) / gear: 持ち物（gear.py の関数名, 引数）
CAST = [
    dict(n='suit', sex='m', body=[('Business_Male_02', None)], hair='Business_Male_02', face=[('Business_Male_02', 1)], h=1.72,
         gear=[('handbag',), ('glasses',), ('mask',), ('backpack', dict(size=(.28, .40, .12)))], walk='m_walk_neutral', idle='m_idle_breathe_02'),
    dict(n='suit50', sex='m', body=[('Business_Male_02', None)], hair='Business_Male_01', face=[('Male_Adult_09', .7), ('Male_Adult_10', .3)], age=.55, h=1.69,
         gear=[('handbag',), ('glasses',), ('mask',)], walk='m_walk_neutral_01', idle='m_idle_look_around_03'),
    dict(n='student_m', sex='m', body=[('Business_Male_06', None)], hair='Male_Adult_01', face=[('Male_Adult_10', .6), ('Business_Male_02', .4)], h=1.70,
         gear=[('backpack',), ('mask',), ('glasses',)], walk='m_walk_cool_01', idle='m_idle_neutral_01'),
    dict(n='shirt', sex='m', body=[('Male_Adult_08', None)], hair='Business_Male_06', face=[('Male_Adult_09', .7), ('Business_Male_02', .3)], age=.25, h=1.73,
         gear=[('backpack',), ('shoulder',), ('glasses',), ('mask',)], walk='m_walk_neutral_02', idle='m_idle_breathe_03'),
    dict(n='tee', sex='m', body=[('Male_Adult_09', None)], hair='Male_Adult_10', face=[('Male_Adult_10', 1)], h=1.74,
         gear=[('backpack',), ('cap',), ('shoulder',)], walk='m_walk_stroll_01', idle='m_idle_look_around_01'),
    dict(n='henley', sex='m', body=[('Male_Adult_06', None)], hair='Male_Adult_08', face=[('Male_Adult_09', 1)], h=1.70,
         gear=[('scarf',), ('cap',), ('backpack',)], walk='m_walk_cool_02', idle='m_idle_neutral_02'),
    dict(n='elder_m', sex='m', body=[('Male_Adult_05', None)], hair='Male_Adult_03', face=[('Male_Adult_09', .5), ('Male_Adult_03', .5)], age=1, h=1.63,
         gear=[('cap',), ('shoulder',), ('glasses',), ('mask',)], walk='m_walk_slow_01', idle='m_idle_breathe_01'),
    dict(n='jogger', sex='m', body=[('Male_Adult_09', 'upper'), ('Sports_Male_04', 'lower')], hair='Sports_Male_04', face=[('Business_Male_02', .5), ('Male_Adult_09', .5)], h=1.71,
         gear=[('cap',)], walk=['m_walk_neutral_01', 'm_run_slow_01'], idle='m_idle_breathe_01'),
    dict(n='office_f', sex='f', body=[('Business_Female_03', None)], hair='Business_Female_03', face=[('Business_Female_03', .5), ('Sports_Female_02', .5)], h=1.59,
         gear=[('shoulder', TOTE), ('mask',)], walk='f_walk_neutral', idle='f_idle_breathe_02'),
    dict(n='tee_f', sex='f', body=[('Female_Adult_17', None)], hair='Female_Adult_03', face=[('Female_Adult_03', 1)], h=1.58, ext=((.02, 1.03), (.045, 1.05)),
         gear=[('scarf',), ('shoulder',), ('mask',)], walk='f_walk_neutral_01', idle='f_idle_look_around_01'),
    dict(n='cardigan', sex='f', body=[('Female_Adult_09', None)], hair='Female_Adult_08', face=[('Sports_Female_02', 1)], h=1.60,
         gear=[('shoulder',), ('handbag', ECO), ('mask',)], walk='f_walk_stroll_01', idle='f_idle_neutral_02'),
    dict(n='knit', sex='f', body=[('Female_Adult_14', None)], hair='Female_Adult_05', face=[('Sports_Female_02', .5), ('Female_Adult_05', .5)], h=1.57,
         gear=[('shoulder', TOTE), ('handbag', ECO), ('mask',), ('glasses',)], walk='f_walk_neutral_02', idle='f_idle_breathe_03'),
    dict(n='student_f', sex='f', body=[('Female_Adult_02', None), ('Female_Adult_12', None)], hair='Female_Adult_12', face=[('Female_Adult_03', .5), ('Sports_Female_02', .5)], h=1.57,
         gear=[('backpack',), ('mask',)], walk='f_walk_neutral_03', idle='f_idle_look_around_03'),
    dict(n='elder_f', sex='f', body=[('Business_Female_02', None)], hair='Female_Adult_14', face=[('Sports_Female_02', .5), ('Business_Female_02', .5)], age=.8, h=1.50,
         gear=[('cap', dict(brim=True)), ('handbag', ECO), ('mask',)], walk='f_walk_slow_02', idle='f_idle_breathe_01'),
    dict(n='boy', sex='c', topo='m', body=[('Male_Child_01', None)], hair='Male_Child_01', face=[('Business_Male_02', 1)], h=1.30,
         gear=[('backpack', dict(kid=True)), ('cap',)], walk='m_walk_neutral_03', idle='m_idle_look_around_02'),
    dict(n='girl', sex='c', topo='f', body=[('Female_Child_01', None)], hair='Female_Child_01', face=[('Female_Adult_03', .4), ('Sports_Female_02', .6)], h=1.26,
         gear=[('backpack', dict(kid=True)), ('cap', dict(brim=True))], walk='f_walk_neutral_04', idle='f_idle_look_around_02'),
]
