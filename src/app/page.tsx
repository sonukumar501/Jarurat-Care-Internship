import ChatBob from "@/components/chat-bot/ChatBob";
import Conversation from "@/components/conversation-section/Conversation";
import { Header } from "@/components/header/Header";
import Hero from "@/components/hero/Hero";

export default function Home() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section>
        <Header />
      </section>
      <section>
        <Hero />
      </section>
      <section>
        <Conversation />
      </section>
      <section>
        <ChatBob />
      </section>
    </div>
  );
}
