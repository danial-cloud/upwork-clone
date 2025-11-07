import MainArea from "./components/MainArea";
import ProfileIntro from "./components/ProfileIntro";

export default function Page() {
  return (
    <main className=" min-h-screen max-w-[1104px] mx-auto">
      <ProfileIntro />
      <MainArea/>
    </main>
  );
}
  