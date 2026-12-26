import { Eyebrow, Mark, Photo, Reg, Section } from "./ui";

/** Omotenashi (#omotenashi): tall framed photo and the idea of Japanese hospitality. */
export function Omotenashi() {
  return (
    <Section id="omotenashi" jp="おもてなし">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:pr-8">
        <div className="lg:col-span-5">
          <div className="ed-frame p-2.5">
            <Reg />
            <div className="relative">
              <Photo
                name="photo-omotenashi"
                alt="Учасники PointCamp із шеф-кухарем у японському ресторані"
                sizes="(min-width: 1024px) 460px, calc(100vw - 62px)"
                className="aspect-[4/5]"
              />
              <span className="absolute right-3 bottom-3 bg-ink px-3 py-1.5 font-mono text-[11px] tracking-wider text-paper uppercase">
                Філософія сервісу
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Eyebrow jp="おもてなし">Гостинність</Eyebrow>
          <h2 className="mt-3 mb-0 text-4xl leading-[0.98] font-extrabold tracking-[-0.025em] sm:text-6xl">
            <Mark>Омотенаші</Mark>
          </h2>
          <p className="mt-6 mb-0 text-lg leading-snug font-medium sm:text-2xl">
            Це японська філософія гостинності: передбачити потреби гостя ще до того, як він про них
            подумає.
          </p>
          <p className="mt-5 mb-0 text-base leading-relaxed text-muted sm:text-lg">
            В основі омотенаші — щирість, яка не чекає на винагороду. Тому в Японії не прийнято
            залишати чайові: уважний сервіс уже є частиною культури.
          </p>
        </div>
      </div>
    </Section>
  );
}
