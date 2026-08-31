//? MUI
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
//?MUI ICONS
import CloudIcon from "@mui/icons-material/Cloud";
//?Component
import Loading from "./loading";
//?Laybrary
import moment from "moment/moment";
import { useTranslation } from "react-i18next";
export default function CardWheather({ dataWeather, direction }) {
  const { t } = useTranslation();
  if (dataWeather.isLoading) {
    return (
      <div className="flex justify-center items-center h-40 text-white">
        <Loading />
      </div>
    );
  }
  console.log("hello");
  const { description } = dataWeather.weatherData.weather[0];
  const { temp, temp_min, temp_max } = dataWeather.weatherData.main;
  const currentTemp = Math.round(temp - 273.15);
  const min = Math.round(temp_min - 273.15);
  const max = Math.round(temp_max - 273.15);
  return (
    <Grid
      container
      spacing={2}
      className="card shadow-xl/20  flex justify-center items-center w-xl text-white p-6  m-10 rounded-xl "
      style={{ direction: direction }}
    >
      <Grid size={8} className="">
        <Typography variant="h2" className="flex justify-start items-center">
          {t("Alexandria")}
        </Typography>
      </Grid>
      <Grid size={4} className="flex justify-end items-end h-20 w-max">
        {moment().format("MMM Do YY")}
      </Grid>
      <hr style={{ width: "90%" }} className="" />
      <Grid size={7} className="grid grid-cols-2 ">
        <Grid className="grid grid-cols-2 col-span-2 mt-5 mb-5">
          <Typography
            variant="h1"
            className="col-span-1 flex justify-start items-center "
          >
            {currentTemp}
          </Typography>
          <Typography
            variant="h4"
            className="col-span-1  flex justify-start items-center"
          >
            <CloudIcon style={{ fontSize: "60px" }} />
          </Typography>
        </Grid>
        <Grid className="col-span-">
          <Typography variant="h6" className="col-span-1  p-3" fontWeight={900}>
            {t(description)}
          </Typography>
          <Typography variant="p" className="col-span-1 ">
            {t("Minimum")}:{min}|{t("Maximum")}:{max}
          </Typography>
        </Grid>
      </Grid>
      <Grid size={5}>
        <Typography variant="h2">
          <CloudIcon style={{ fontSize: "200px" }} className="" />
        </Typography>
      </Grid>
    </Grid>
  );
}
