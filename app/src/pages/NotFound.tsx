import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <div className="flex min-h-[70vh] items-center bg-white pt-28 pb-20 text-[#040405]">
    <div className="container max-w-2xl text-center">
      <p className="font-chalk text-3xl text-malachite-deep">Off the menu</p>
      <h1 className="mt-3 font-display text-5xl font-bold tracking-[-0.03em]">This page doesn't exist</h1>
      <p className="mt-4 text-gray-700">The link may be old. Head back to the homepage to see what Savv8 does.</p>
      <Button asChild className="mt-8 h-12 rounded-full bg-[#040405] px-7 font-semibold text-white hover:bg-board">
        <Link to="/">Go to the homepage</Link>
      </Button>
    </div>
  </div>
);

export default NotFound;
