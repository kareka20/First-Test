//? Component
import CardWheather from "./CardWeather";
import WeatherReducer, { initailstate } from "./WeatherReducer";
//? MUI
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useEffect, useReducer, useState } from "react";
//? Laybrary
import axios from "axios";
import { useTranslation } from "react-i18next";
export default function ContanerWeather() {
  const [weather, dispatch] = useReducer(WeatherReducer, initailstate);
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState("ar");
  const [direction, setDirection] = useState("rtl");
  const changeLanguageCard = () => {
    const newLang = language === "ar" ? "en" : "ar";
    const newDir = language === "ar" ? "ltr" : "rtl";
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    setDirection(newDir);
  };
  //!== AXIOS ==!//
  useEffect(() => {
    i18n.changeLanguage(language);
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=31.205753&lon=29.924526&appid=c9cf53e5266d089556d705b88d130409",
        {
          timeout: 5000,
        },
      )
      .then((response) => {
        dispatch({
          type: "SUCCESS",
          paylod: {
            response: response.data,
          },
        });
      })
      .catch((error) => {
        console.log(error);
        dispatch({
          type: "ERROR",
          paylod: {
            error: error,
            message: "حدث خطأ  بالبيانات يا عزيزي",
          },
        });
      })
      .finally(() => {});
    return console.log("Done");
  }, []);
  return (
    <Grid className="" style={{ direction: !direction }}>
      <CardWheather dataWeather={weather} direction={direction} />
      <Button
        color="secondary"
        variant="contained"
        onClick={changeLanguageCard}
      >
        {t("عربي")}
      </Button>
    </Grid>
  );
}
