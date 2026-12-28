import Cta from "@/components/Cta";

const NotFound = () => (
  <div className="flex min-h-[75vh] items-center bg-blush pt-28 pb-20 text-ink">
    <div className="wrap max-w-3xl">
      <h1 className="display-1 max-w-[14ch]">This page doesn’t exist.</h1>
      <p className="lede mt-6 max-w-lg ">
        The link may be old. Head back to the homepage to see what Savv8 does.
      </p>
      <div className="mt-9">
        <Cta to="/" variant="ink">Go to the homepage</Cta>
      </div>
    </div>
  </div>
);

export default NotFound;
