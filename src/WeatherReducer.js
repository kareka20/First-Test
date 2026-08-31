export const initailstate = {
  weatherData: null,
  isLoading: true,
  errors: null,
};
export default function WeatherReducer(current, action) {
 console.log(current)
  const { type, paylod } = action;
  switch (type) {
    case "SUCCESS": {
      return {
        ...current,
        weatherData: paylod.response,
        errors: null,
        isLoading: false,
      };
    }
    case "ERROR": {
      return { ...current, errors: paylod.message, isLoading: false };
    }
    case "SUCCESSCairo": {
      return {
        ...current,
        weatherData: paylod.response,
        errors: null,
        isLoading: false,
      };
    }
    case "ERRORCairo": {
      return { ...current, errors: paylod.message, isLoading: false };
    }
    default:
      return current;
  }
}
