import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useState, useEffect } from "react";
import Spiner from "./spiner";
import ErrorMessage from "./errorruser";

export default function CardEX() {
  const [spiner, setSpiner] = useState(true);
  const [erMessage, setErMessage] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        const userData = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!userData.ok) {
          throw new Error("حدث خطأ في جلب البيانات");
        }
        const user = await userData.json();
        setUsers(user);
      } catch (err) {
        setErMessage(true);
        console.log(Error("ERROR DATA:", err));
      } finally {
        setSpiner(false);
      }
    }
    getData();
  }, []);
  return (
    <div className="max-w-md flex justify-center items-center flex-col">
      {erMessage ? <ErrorMessage /> : null}
      {spiner ? (
        <Spiner />
      ) : (
        users.map((u) => {
          return (
            <Card
              key={u.id}
              variant="outlined"
              className="bg-blue-600 flex justify-center items-center p-10 m-2 "
            >
              <CardContent>
                <Typography variant="h4" component="div">
                  {u.name}
                </Typography>
                <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                  {u.email}
                </Typography>
              </CardContent>
            </Card>
          );
        })
      )}
    </div>
  );
}
