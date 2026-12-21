import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/ui/Loader";

const ShortenUrlPage = () => {
  const { url } = useParams();

  useEffect(() => {
    if (url) {
      window.location.href = `${import.meta.env.VITE_BACKEND_URL}/${url}`;
    }
  }, [url]);

  return <Loader label="Redirecting to destination..." />;
};

export default ShortenUrlPage;
