// Authored visual eye proportions. Physical body/contact data is independent.
// Cartoon10 deliberately allows larger globes than the former 1.25 art limit.
export const AUTHORED_EYE_SCALE_LIMITS=Object.freeze({minimum:1,maximum:2.00});
export function validateAuthoredEyeScale(value){
 if(!Number.isFinite(value)||value<AUTHORED_EYE_SCALE_LIMITS.minimum||value>AUTHORED_EYE_SCALE_LIMITS.maximum)throw Error('Invalid authored render optics');
 return value;
}
