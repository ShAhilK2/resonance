import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";

const page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background gap-4 flex-col">
      <h1 className="text-2xl font-semibold">Welcome to Resonance</h1>
      <div className="flex items-center gap-4">
        <OrganizationSwitcher />
        <UserButton />
      </div>
    </div>
  );
};

export default page;
