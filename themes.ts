export const palette = {
 petrol:'#3B7482',accent:'#E60023',hover:'rgba(0,0,0,.07)',paper:'#FFFFFF',silver:'#C2BFC0',
 stone:'#A29FA1',pewter:'#8E898B',graphite:'#626061',charcoal:'#343334',ink:'#1E1E1E'
}
const {paper,silver,stone,pewter}=palette
const wash=(grey:string,amount:number)=>`color-mix(in srgb, ${grey} ${amount}%, ${paper})`
export const themes:Record<string,string>={
 home:wash(silver,45),services:paper,consulting:silver,distribution:stone,
 retail:wash(silver,65),about:wash(silver,45),experience:wash(stone,50),contact:wash(silver,80)
}
