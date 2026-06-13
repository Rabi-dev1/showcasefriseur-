import { BookButton, CallButton, WhatsAppButton } from "./cta";

type CtaBannerProps = {
  title?: string;
  text?: string;
  whatsappMessage?: string;
};

/**
 * Wiederverwendbarer Conversion-Block für Landingpages und Unterseiten.
 */
export default function CtaBanner({
  title = "Bereit für deinen Wohlfühl-Termin?",
  text = "Sichere dir deinen Wunschtermin – online in unter einer Minute, telefonisch oder ganz unkompliziert per WhatsApp.",
  whatsappMessage,
}: CtaBannerProps) {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-sand-100 via-terra-100 to-sand-200 px-6 py-10 text-center sm:px-10 lg:py-14">
      <h2 className="font-display text-2xl font-semibold text-olive-900 sm:text-3xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-warmgray-700">{text}</p>
      <div className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <BookButton />
        <CallButton />
        <WhatsAppButton message={whatsappMessage} />
      </div>
    </section>
  );
}
