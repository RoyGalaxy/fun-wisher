'use client';

import Letter from "@/components/common/Letter";
import SplitText from "@/components/ui/SplitText"
import TextType from "@/components/ui/TextType"
import { useEffect, useState } from "react";

interface Message {
  title: string,
  style?: string,
  type: string,
}

interface Letter {
  title: string,
  content: string;
  image: string,
  buttonText: string;
  buttonAction: () => void;
}



export default function Home() {
  const [viewCount, setViewCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [messageCount, setMessageCount] = useState(0);
  const [letterCount, setLetterCount] = useState(0);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => {
      requestAnimationFrame(() => {
        setFontsLoaded(true);
      });
    });
  }, []);

  const increaseViewCount = async () => {
    const res = await fetch('/api/visit?userId=sneha')
    const data = await res.json();
    console.log(data)
  }

  const getViewCount = async () => {
    const res = await fetch('/api/visit/count?userId=sneha')
    const data = await res.json();
    setViewCount(data.visits);
    return data
  }

  const buttonAction = () => {
    if (letterCount == letters.length - 1) {
      location.reload();
      return;
    } else if (letterCount == letters.length - 2) {
      increaseViewCount();
    }
    setLetterCount(letterCount + 1);
  }

  useEffect(() => {
    getViewCount().then(() => {
      setLoading(false);
    })
  }, [])

  useEffect(() => {
    fetch("/api/devices")
      .catch(console.error);
  }, []);

  const messages: Message[] = JSON.parse(process.env.NEXT_PUBLIC_MESSAGES || "[]")

  const letters: Letter[] = JSON.parse(process.env.NEXT_PUBLIC_LETTERS || "[]");

  const messages_exceeded: Message[] = JSON.parse(process.env.NEXT_PUBLIC_MESSAGES_EXCEEDED || "[]")

  const letters_exceeded: Letter[] = JSON.parse(process.env.NEXT_PUBLIC_LETTERS_EXCEEDED || "[]")

  if (loading || !fontsLoaded) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-[100svh] overflow-hidden px-[5vw] bg-purple-100">

      </div>
    )
  }

  if (viewCount > 0) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-[100svh] overflow-hidden px-[5vw] bg-purple-100">
        {messageCount < messages_exceeded.length ? <div>
          {messages_exceeded[messageCount].type == "split" && <SplitText
            key={messageCount}
            text={messages_exceeded[messageCount].title}
            className={`montserrat-font text-3xl overflow-visible font-semibold text-center text-violet-500 ${messages_exceeded[messageCount].style || ""}`}
            delay={70}
            duration={2}
            ease="elastic.out(1,0.3)"
            splitType={"chars"}
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.4}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={() => { messageCount < messages_exceeded.length && setMessageCount(messageCount + 1) }}
          />}

          {messages_exceeded[messageCount].type == "type" && <TextType
            key={messageCount}
            text={[messages_exceeded[messageCount].title, ""]}
            typingSpeed={60}
            deletingSpeed={30}
            className="montserrat-font text-3xl font-bold text-center"
            textColors={["#8B5CF6"]}
            cursorClassName="text-purple-500 text-3xl font-bold"
            pauseDuration={800}
            showCursor={true}
            onSentenceComplete={() => { messageCount < messages_exceeded.length && setMessageCount(messageCount + 1) }}
            cursorCharacter="▎"
          />}
        </div> :
          <div>
            <Letter key={letterCount} index={letterCount} title={letters_exceeded[letterCount].title} content={letters_exceeded[letterCount].content} image={letters_exceeded[letterCount].image} />
            <button onClick={() => { location.replace(process.env.NEXT_PUBLIC_TEXT || "/") }} className="mt-8 p-4 bg-purple-500 w-full text-white text-xl font-semibold rounded-2xl shadow-lg">
              {letters_exceeded[letterCount].buttonText}
            </button>
          </div>}
      </div>
    )
  }


  return (
    <div className="relative flex flex-col items-center justify-center min-h-[100svh] overflow-hidden px-[5vw] bg-purple-100">
      {messageCount < messages.length ? <div>
        {messages[messageCount].type == "split" && <SplitText
          key={messageCount}
          text={messages[messageCount].title}
          className={`montserrat-font text-3xl overflow-visible font-semibold text-center text-violet-500 ${messages[messageCount].style || ""}`}
          delay={70}
          duration={2}
          ease="elastic.out(1,0.3)"
          splitType={"chars"}
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.4}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={() => { messageCount < messages.length && setMessageCount(messageCount + 1) }}
        />}

        {messages[messageCount].type == "type" && <TextType
          key={messageCount}
          text={[messages[messageCount].title, ""]}
          typingSpeed={60}
          deletingSpeed={30}
          className="montserrat-font text-3xl font-bold text-center"
          textColors={["#8B5CF6"]}
          cursorClassName="text-purple-500 text-3xl font-bold"
          pauseDuration={800}
          showCursor={true}
          onSentenceComplete={(sentence, index) => { messageCount < messages.length && setMessageCount(messageCount + 1) }}
          cursorCharacter="▎"
        />}
      </div> :
        <div>
          <Letter key={letterCount} index={letterCount} title={letters[letterCount].title} content={letters[letterCount].content} image={letters[letterCount].image} />
          <button onClick={buttonAction} className="mt-8 p-4 bg-purple-500 w-full text-white text-xl font-semibold rounded-2xl shadow-lg">
            {letters[letterCount].buttonText}
          </button>
        </div>}
    </div>

  );
}
