import { Helmet } from "react-helmet-async";


const NotFound = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-center">
        <Helmet>
            <title>404 Not Found</title>
        </Helmet>
      <h1 className="text-6xl font-bold text-black">404</h1>
      <p className="text-3xl font-bold my-4">Oops! The page you&apos;re looking for does not exist.</p>
    </div>
  );
};

export default NotFound;
