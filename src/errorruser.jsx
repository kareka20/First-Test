import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";

export default function ErrorMessage() {
  return (
    <Alert severity="error">
      <AlertTitle>Error</AlertTitle>
      This is an error Alert with a scary title.
    </Alert>
  );
}
