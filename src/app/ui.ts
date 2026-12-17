// Shared Tailwind class strings. Keep every class a complete literal so Tailwind's scanner finds it.
export const glass = 'border border-white/70 bg-white/40 bg-[linear-gradient(160deg,#ffffff52,transparent_50%,#ffffff1f)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_#ffffffe6,inset_0_-1px_2px_#ffffff80,0_20px_60px_-20px_#5e35b433]';
export const press = 'cursor-pointer transition-[scale,translate,background-color,box-shadow,filter,color] duration-[380ms] ease-glide active:duration-120 active:ease-press motion-safe:active:scale-[.97]';
export const purpleButton = `inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#7940db]/55 bg-[linear-gradient(180deg,#8954eb_0%,#7027dd_49%,#5514c8_100%)] font-semibold text-white shadow-[inset_0_1px_2px_#f9e6ffa8,inset_0_-2px_4px_#48059c55,0_9px_20px_#6526d84d] hover:brightness-108 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${press}`;
export const frostedMenu = 'border border-white/90 bg-[#f8f4ff]/90 bg-[linear-gradient(155deg,#ffffffaf,transparent_70%)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_2px_#ffffffda,0_24px_60px_-18px_#5821ab40]';
export const menuGlide = 'origin-top transition-[opacity,translate,scale,visibility] duration-[340ms] ease-glide';
export const menuPose = (open: boolean) => (open ? 'visible opacity-100' : 'invisible opacity-0 motion-safe:-translate-y-2 motion-safe:scale-[.975]');
export const depth = (x: number, y: number) => `translate3d(calc(var(--px) * ${x}px), calc(var(--py) * ${y}px), 0)`;
