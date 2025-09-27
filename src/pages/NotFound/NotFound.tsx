import notFound from "../../assets/Images/error.svg";
export default function NotFound() {
  return (
    <div className="fixed top-0 left-0 right-0 bottom-0 z-20 bg-white flex flex-col justify-center items-center">
      <img className="w-96" src={notFound} alt="notFound" />
    </div>
  );
}
