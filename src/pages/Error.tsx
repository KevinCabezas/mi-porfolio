import { useTranslation } from "react-i18next";

export default function Error() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center h-screen">
      <h1 className="text-4xl font-bold text-red-600">
        {t("not_found")}
      </h1>
    </div>
  );
}
