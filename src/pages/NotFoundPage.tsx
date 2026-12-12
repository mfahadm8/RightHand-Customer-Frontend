import { useEffect } from "react";
import { useLang } from "@/i18n/useLang";
import PageStatus from "@/pages/listing/components/PageStatus";

/** Any link this site does not know (strengthening plan item 1): say so and point to righthand.pk. */
const NotFoundPage = () => {
  const { lang, t, dir } = useLang();
  useEffect(() => {
    document.title = t("notFound.title");
  }, [t]);
  return (
    <main lang={lang} dir={dir} className="mx-auto max-w-[720px] space-y-3 p-4">
      <PageStatus title={t("notFound.title")} body={t("notFound.body")} />
      <a href="https://righthand.pk" className="flex min-h-12 items-center justify-center rounded-xl bg-neutral-900 px-4 font-bold text-white">
        {t("notFound.home")}
      </a>
    </main>
  );
};

export default NotFoundPage;
