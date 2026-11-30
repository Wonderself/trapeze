"""Explicit CPU source contract for preserved 19-entry and appended21 palettes."""
RENDER_PREFIX=['pelvis','torso','head','shoulderNegative','elbowNegative','wristNegative','shoulderPositive','elbowPositive','wristPositive','hipNegative','kneeNegative','ankleNegative','hipPositive','kneePositive','anklePositive','clavicleNegative','claviclePositive','forearmTwistNegative','forearmTwistPositive']
PROXIMAL_NAMES=['forearmProximalNegative','forearmProximalPositive']
def validate_palette(names,version=None):
 if len(names)not in [19,21]or names[:19]!=RENDER_PREFIX or len(set(names))!=len(names):raise RuntimeError('Exact preserved19 or declared21 render palette required')
 if len(names)==19:
  if version not in [None,19]:raise RuntimeError('A nineteen-entry source cannot request21')
 elif version!=21 or names[19:]!=PROXIMAL_NAMES:raise RuntimeError('Explicit renderRigVersion21 and exact proximal names required')
 return len(names)
def validate_initial_bind(bind,count):
 import math
 if not bind or bind.get('policy')!='inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND':raise RuntimeError('Explicit INITIAL source bind witness required')
 for key in ['meshBindMatrix','meshBindMatrixInverseInitial']:
  if len(bind[key])!=16 or not all(math.isfinite(v)for v in bind[key]):raise RuntimeError('Invalid initial matrix '+key)
 if len(bind['boneInverses'])!=count or any(len(v)!=16 or not all(math.isfinite(q)for q in v)for v in bind['boneInverses']):raise RuntimeError('Invalid bone inverse palette')
 if count==21 and (bind['boneInverses'][19]!=bind['boneInverses'][4]or bind['boneInverses'][20]!=bind['boneInverses'][7]):raise RuntimeError('Proximal inverses must duplicate unchanged elbows4/7')
