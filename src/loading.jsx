import Skeleton from "@mui/material/Skeleton";
export default function Loading() {
  return (
    <div>
      <Skeleton variant="rectangular" width={210} height={118} />
      <Skeleton />
      <Skeleton width="60%" />
    </div>
  );
}
