import { useEffect } from "react";
import "./BitrixForm.scss";

interface ValidatorOptions {
  redirectUrl: string;
}

interface BitrixFormProps {
  src: string;
  data: string;
  validatorOptions?: Partial<ValidatorOptions>;
}

const VALIDATOR_CONFIG = {
  emailFieldName: "",
  naturalFieldNames: ["CONTACT_UF_CRM_NODES"],
  lengthRestrictedFieldNames: {
    CONTACT_EMAIL: 250,
    CONTACT_POST: 128,
    CONTACT_NAME: 50,
    CONTACT_UF_CRM_COMPANY: 255,
    CONTACT_UF_CRM_COMPANY_TAX_ID: 50,
    CONTACT_UF_CRM_PRODUCT_INTEREST: 255,
    CONTACT_UF_CRM_FORM_QUESTION_2: 255,
    CONTACT_UF_CRM_FORM_QUESTION_3: 255,
    CONTACT_UF_CRM_FORM_QUESTION_5: 255,
  },
};

declare global {
  interface Window {
    initBxFormValidator: (config: unknown) => void;
  }
}

export function BitrixForm({ src, data, validatorOptions }: BitrixFormProps) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = src + "?" + ((Date.now() / 180000) | 0);
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://storage.yandexcloud.net/kasperskyform/validator.js";
    script.async = true;
    document.body.appendChild(script);

    if (window.initBxFormValidator) {
      window.initBxFormValidator({
        formId: data,
        ...VALIDATOR_CONFIG,
        ...(validatorOptions && { redirectUrl: validatorOptions.redirectUrl }),
      });
    }

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return <script data-b24-form={data} data-skip-moving="true"></script>;
}
