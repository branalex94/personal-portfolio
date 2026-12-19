import es from "../data/es.json";
import en from "../data/en.json";

const languages: { [key: string]: any } = {
    es,
    en
}

export function getDataFromLanguage<T>(lang: string, key: string): T {
    const langData = languages[lang];
    if (!langData) throw new Error("Language not supported");
    if (!langData[key]) throw new Error("Key not found in data");
    return langData[key] as T;
}
