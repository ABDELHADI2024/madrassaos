export function isOwnSchoolPath(school:string,path:string|null):boolean {
  return Boolean(school && path && path.startsWith(school+'/') &&
    !/[\\%?#]/.test(path) && path.split('/').every(part=>part && part!=='.' && part!=='..'));
}
