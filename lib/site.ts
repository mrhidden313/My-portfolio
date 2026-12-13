export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fktech.site"
).replace(/\/$/, "");

export const SITE_NAME = "FKTECH";
export const PERSON_TITLE = "Mr";
export const GIVEN_NAME = "Farman";
export const PERSON_NAME = `${PERSON_TITLE} ${GIVEN_NAME}`;
export const RESUME_FILENAME = `${PERSON_TITLE}_${GIVEN_NAME}_Resume.pdf`;
export const CONTACT_EMAIL = "farmanwrites10@gmail.com";

