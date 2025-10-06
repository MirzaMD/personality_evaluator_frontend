"use client"
import { Card } from "@/components/card";
import axios from "axios"
import { useState } from "react";
import { easeInOut, motion, Variants } from "framer-motion";

export default function Home() {
  const [qIdx, setQIdx] = useState<number>(0)
  const [summary, setSummary] = useState<string>("")
  const [ans, setAns] = useState<string>("")
  const [answers, setAnswers] = useState<string[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  const questions = [
    "If you could learn one new skill instantly, what would it be and why?",
    "How do you approach a situation you've never faced before?",
    "Describe a time when you had to think creatively to solve a problem.",
    "When you start a big project, how do you usually plan or organize your work?",
    "What do you do when you realize you've made a mistake?",
    "How do you stay focused when you're overwhelmed or distracted?",
    "How do you feel when you're in a large group of people?",
    "How do you usually make new friends or connections?",
    "What kind of environment makes you feel energized?",
    "How do you usually handle disagreements with others?",
    "What's more important to you — honesty or kindness? Why?",
    "How do you react when someone needs your help but you're busy?",
    "How do you respond when things don't go as planned?",
    "What situations make you feel stressed, and how do you deal with them?",
    "How do you usually comfort yourself when you're upset?",
    "What motivates you to get out of bed every day?",
    "What's your biggest fear — and how do you think it shapes your decisions?",
    "Describe your ideal day.",
    "If someone criticizes your work, how do you respond?",
    "If you had unlimited power for a day, what would you change about the world?"
  ]

  const disappear_and_appear: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: 1.8,
        ease: easeInOut
      }
    }
  }

  const sub = async () => {
    const info = questions.map((question, index) => ({
      q: question,
      a: answers[index] || "I choose not to answer this"
    }));

    const payload = {
      info
    };

    try {
      setLoading(true); // Show loader

      const res = await axios.post(
        "https://perosnal-evaluator-backend.onrender.com/api/personality_evaluator",
        payload,
        { withCredentials: true }
      );

      if (res.status === 200) {
        setSummary(res.data.personality_summary);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false); // Hide loader after response
    }
  };

  function storingAnswers() {
    setAnswers((cur) => [...cur, ans]);
    setQIdx((cur) => cur + 1);
    setAns("");
  }

  async function triggerEvent() {
    if (qIdx === questions.length - 1) {
      await sub();
    } else {
      storingAnswers();
    }
  }

  return (
    <div className={`min-h-screen bg-[linear-gradient(white,#ba4747,#baba50,#40cb5c,#35a493,white)]`}>
      <motion.h1
        className={`text-xl sm:text-4xl text-stone-50 font-serif font-extralight absolute top-[20%] w-full text-center`}>
        Personality Evaluator
      </motion.h1>

      {/* 🌀 Loader */}
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-[#00000090] backdrop-blur-sm z-50"
        >
          <motion.div
            className="w-16 h-16 border-4 border-t-white border-[#e05858] rounded-full animate-spin"
            transition={{ repeat: Infinity, duration: 1 }}
          />
          <p className="text-white ml-4 font-serif text-lg">Analyzing your personality...</p>
        </motion.div>
      )}

      {!summary && !loading ? (
        <>
          <p
            className={`text-lg sm:text-2xl text-stone-50 font-serif font-extralight absolute top-[27%] w-full text-center`}
          >
            {qIdx + 1}/20
          </p>
          <div
            className={`w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#063d04]`}
          >
            <Card question={questions[qIdx]} ans={ans} setAns={setAns} />
          </div>
          <motion.button
            type="button"
            onClick={triggerEvent}
            variants={disappear_and_appear}
            initial="hidden"
            animate="show"
            className={`px-2 sm:px-4 bg-[#e05858] rounded-xl font-serif font-bold text-white absolute bottom-[27%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-lg sm:text-2xl border-white border-2 hover:bg-[#ffffff34] cursor-pointer active:bg-[#afaf00]`}
            style={{ boxShadow: `8px 8px 5px purple` }}
          >
            {qIdx === questions.length - 1 ? "Submit" : "Next"}
          </motion.button>
        </>
      ) : summary && !loading ? (
        <div
          className={`w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`}
        >
          <motion.p
            variants={disappear_and_appear}
            initial="hidden"
            animate="show"
            className={`text-sm sm:text-lg font-serif font-bold text-stone-50 bg-[#00000058] border-2 border-white rounded-md m-2`}
          >
            {summary}
          </motion.p>
        </div>
      ) : null}
    </div>
  );
}
