// Shared Tailwind class strings. Keep every class a complete literal so Tailwind's scanner finds it.
export const glass = 'border border-white/70 bg-white/40 bg-[linear-gradient(160deg,#ffffff52,transparent_50%,#ffffff1f)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_0_#ffffffe6,inset_0_-1px_2px_#ffffff80,0_20px_60px_-20px_#5e35b433]';
export const press = 'cursor-pointer transition-[scale,translate,background-color,box-shadow,filter,color] duration-[380ms] ease-glide active:duration-120 active:ease-press motion-safe:active:scale-[.97]';
export const purpleButton = `inline-flex min-h-11 items-center justify-center gap-3 rounded-full border border-[#7940db]/55 bg-[linear-gradient(180deg,#8954eb_0%,#7027dd_49%,#5514c8_100%)] font-semibold text-white shadow-[inset_0_1px_2px_#f9e6ffa8,inset_0_-2px_4px_#48059c55,0_9px_20px_#6526d84d] hover:brightness-108 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${press}`;
export const frostedMenu = 'border border-white/90 bg-[#f8f4ff]/90 bg-[linear-gradient(155deg,#ffffffaf,transparent_70%)] backdrop-blur-2xl backdrop-saturate-[180%] shadow-[inset_0_1px_2px_#ffffffda,0_24px_60px_-18px_#5821ab40]';
export const menuGlide = 'origin-top transition-[opacity,translate,scale,visibility] duration-[340ms] ease-glide';
export const menuPose = (open: boolean) => (open ? 'visible opacity-100' : 'invisible opacity-0 motion-safe:-translate-y-2 motion-safe:scale-[.975]');
export const depth = (x: number, y: number) => `translate3d(calc(var(--px) * ${x}px), calc(var(--py) * ${y}px), 0)`;

// Section building blocks shared by the sections below the hero.
export const eyebrow = 'inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/50 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted shadow-[inset_0_1px_0_#fff] backdrop-blur-xl';
export const sectionTitle = 'text-[clamp(32px,3.6vw,52px)] leading-[1.06] font-bold tracking-[-.04em] text-balance';
export const accentText = 'bg-[linear-gradient(175deg,#6d28d9_10%,#9333ea_90%)] bg-clip-text text-transparent';
export const glassPill = `inline-flex items-center gap-2 rounded-full py-2.5 pr-5 pl-3 text-[15px] font-medium ${glass}`;
export const iconTile = 'grid size-12 shrink-0 place-items-center rounded-[15px] border border-white/80 bg-[linear-gradient(145deg,#fdf8ff,#e6d6fd_70%,#d6cafc)] text-[#6d28d9] shadow-[inset_0_1px_2px_#fff,0_4px_12px_-4px_#7045bc40]';
export const liftCard = 'transition-[translate,box-shadow,background-color] duration-[380ms] ease-glide hover:bg-white/60 hover:shadow-[inset_0_1px_0_white,0_0_0_1px_#7c3aed40,0_28px_60px_-22px_#6333be66] motion-safe:hover:-translate-y-1';
export const glassButton = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#7c3aed]/25 bg-white/60 px-6 text-[15px] font-semibold text-ink shadow-[inset_0_1px_0_#fff,0_6px_18px_-10px_#5e35b466] backdrop-blur-xl hover:border-[#7c3aed]/45 hover:bg-white/90 hover:text-[#6d28d9] ${press}`;
export const glassCard = `group h-full rounded-[28px] p-7 ${liftCard} ${glass}`;
export const featured = 'bg-white/70 shadow-[inset_0_1px_0_white,0_0_0_1.5px_#7c3aed59,0_30px_70px_-24px_#6d28d980]';
export const badge = 'rounded-full border border-[#7c3aed]/15 bg-[#ede4ff] px-3 py-1 text-[13px] font-semibold text-[#6d28d9]';
export const checkDot = 'grid size-6 shrink-0 place-items-center rounded-full bg-[#ede4ff] text-[#6d28d9]';
export const field = 'mt-2 block min-h-11 w-full rounded-xl border border-[#a890d1] bg-white/80 px-3 py-2 text-base font-normal text-ink shadow-[inset_0_1px_2px_#5e35b40f] focus:border-[#7c3aed] focus:bg-white';
