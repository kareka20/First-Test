//? FONTS
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/900.css";
//?Component
import ContanerWeather from "./ContanerWeather";
import "./App.css";
//?MUI
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
//?Hooks
import { useState } from "react";
function App() {
  const [mode, setMode] = useState("light");
  const modeTheme = createTheme({
    palette: {
      mode: mode,
      primary: {
        main: "rgba(0, 0, 255, 0.653) ",
      },
      secondary: {
        main: "#ff000000",
      },
      components: {
        MuiButtonBase: {
          defaultProps: {
            disableRipple: true,
          },
        },
      },
    },
    typography: {
      fontFamily: "Cairo, sans-serif",
    },
  });
  function handelChangeMode() {
    mode === "light" ? setMode("dark") : setMode("light");
    console.log(mode);
  }
  return (
    <ThemeProvider theme={modeTheme}>
      <CssBaseline />
      <Grid
        container
        className={`flex justify-center items-center bg-linear-to-r ${
          mode === "light"
            ? "from-indigo-500 from-10% via-sky-500 via-30% to-blue-700 to-90% :bg-gray-900"
            : "bg-gray-800"
        } w-full h-lvh `}
      >
        <ContanerWeather />
        <Button
          fontWeight={700}
          color="secondary"
          variant="contained"
          onClick={() => {
            handelChangeMode();
          }}
          sx={{ position: "absolute", bottom: 20, right: 20 }}
        >
          {mode === "dark" ? "Light" : "Dark"} Mode
        </Button>
      </Grid>
    </ThemeProvider>
  );
}
export default App;
