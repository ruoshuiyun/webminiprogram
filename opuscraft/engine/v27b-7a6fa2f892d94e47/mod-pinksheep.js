export const PINK_SHEEP_SEED="6666666666666666666";export function isPinkSheepSeed(value){return String(value??"")===PINK_SHEEP_SEED}const LETTER_PAGES=[`亲爱的玩家：
当你读到这行字的时候，我已经消失在这片方块世界里了。`,"我是种子 666666666666666666 独有的粉羊，从你生成世界的那一刻，我就在五格之内等你。我一路跟在你的身后，不吵不闹，只是想陪着孤单的你。",`我不怪你。
我明白，在这个世界里，生存本就是这样。羊毛、羊肉，都是你活下去的资源。
能跟着你走过草地，看过朝阳穿过云层，我已经很知足了。`,`如果你还愿意想起我，下次再打开这个种子的时候，能不能慢一点？
不用急着收集物资，停下来，陪我看看远方的山，看看慢慢沉下去的落日。`,`方块会不断生成，时间会不断向前。
但在这个种子里，曾经有一只粉色小羊，一心一意地追随过你。
再见啦。
——那只一直跟着你的粉羊`];export function pinkSheepLetterPages(){return LETTER_PAGES.map(page=>page.replace(/\n\n+/g,`
`))}export const PINK_SHEEP_MEAT_BUFFS=[["strength",-1,0],["haste",-1,0],["regeneration",-1,0],["resistance",-1,0],["fire_resistance",-1,0],["water_breathing",-1,0],["night_vision",-1,0],["health_boost",-1,0],["absorption",-1,0],["saturation",-1,0],["luck",-1,0]];
