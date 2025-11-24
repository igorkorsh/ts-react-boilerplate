// import { BitrixForm } from "@/components/bitrix-form/BitrixForm";
import { Cookie } from "@/components/cookie/Cookie";
import { Footer } from "@/components/footer/Footer";
import { Navigation } from "@/components/navigation/Navigation";

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        {/* <BitrixForm
          src="https://cdn-ru.bitrix24.ru/b27377444/crm/form/loader_205.js"
          data="inline/205/scmv7z"
        /> */}
      </main>
      <Footer />
      <Cookie />
    </>
  );
}
