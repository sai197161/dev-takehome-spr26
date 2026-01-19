"use client";

import { useState } from "react";
import Image from "next/image";

// faces
type Face = "excited" | "neutral" | "tired" | "confident" | "nervous" | "sly";

type Choice = {
  text: string;
  next: number;
};

type Scene = {
  id: number;
  face: Face;
  text: string;
  choices?: Choice[];
  isFinal?: boolean;
};

const scenes: Scene[] = [
  {
    id: 1,
    face: "neutral",
    text: "Hey, you found my super cool page!!",
    choices: [
      { text: "Huh", next: 2 },
      { text: "What’s this?", next: 3 },
    ],
  },
  {
    id: 2,
    face: "nervous",
    text: "You know, the one you asked me to make…?",
    choices: [
      { text: "Uhh yeah sure…", next: 4 },
      { text: "Ohhh yeah I know what your talking about", next: 5 },
    ],
  },
  {
    id: 3,
    face: "sly",
    text:
      "It’s a place where you can learn a little more about me!! Wait, pop quiz lol. What’s my name?",
    choices: [
      { text: "Bingus", next: 6 },
      { text: "Wingus", next: 6 },
    ],
  },
  {
    id: 4,
    face: "tired",
    text: "wait , why are you here then omg…well I guess we better get this over then",
    choices: [{ text: "Continue", next: 7 }],
  },
  {
    id: 5,
    face: "excited",
    text: "That’s awesome, cus I spent a long time making this!",
    choices: [{ text: "Continue", next: 3 }],
  },
  {
    id: 6,
    face: "tired",
    text: "Its actually none of those. oh boy….",
    choices: [{ text: "Continue", next: 7 }],
  },
  {
    id: 7,
    face: "confident",
    text:
      "My name is Sai, and I’m a second year cs undergrad. I love to code and make fun things.",
    choices: [
      { text: "Why bits of good?", next: 8 },
      { text: "Can you tell me something actually interesting?", next: 9 },
    ],
  },
  {
    id: 8,
    face: "excited",
    text:
      "I’d really love the opportunity to use my tech knowledge towards real world impacts, all while working with amazing people!",
    choices: [
      { text: "Very cool, very cool", next: 10 },
      { text: "Boooooring", next: 9 },
    ],
  },
  {
    id: 9,
    face: "tired",
    text:
      "No need for an attitude. I also love to play games, bake, and play the piano. though I’m not very good",
    choices: [
      { text: "Hmmm i see", next: 10 },
      { text: "Wanna play ffxv comrades?", next: 11 },
    ],
  },
  {
    id: 10,
    face: "neutral",
    text:
      "Thanks for listening to me talk a little bit about myself. Hope you enjoyed!!",
    isFinal: true,
    choices: [],
  },
  {
    id: 11,
    face: "excited",
    text: "Yes omg I really want someone to play with!!",
    choices: [{ text: "Continue", next: 10 }],
  },
];

// "excited" | "neutral" | "tired" | "confident" | "nervous" | "sly"
const faceToImage: Record<Face, string> = {
  excited: "/portraits/excited.png",
  neutral: "/portraits/neutral.png",
  tired: "/portraits/tired.png",
  confident: "/portraits/confident.png",
  nervous: "/portraits/nervous.png",
  sly: "/portraits/sly.png",
};

export default function CoolPage() {
  const [sceneId, setSceneId] = useState(1);

  const scene = scenes.find((s) => s.id === sceneId);


  if (!scene) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black">
        <p>Scene not found: {sceneId}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black flex items-center justify-center p-6">
      <div className="flex w-full max-w-5xl gap-6 border-4 border-black p-6">
        {/* Portrait (me? lol)*/}
        <div className="w-64 border-4 border-black">
          <Image
            src={faceToImage[scene.face]}
            alt="Character portrait"
            width={256}
            height={256}
            className="pixelated"
          />
        </div>

        {/* Dialogue Bro */}
        <div className="flex-1 flex flex-col">
          {/* Speech Bubble Stuff*/}
          <div className="relative border-4 border-black p-4 mb-4">
            <p className="text-sm leading-relaxed">{scene.text}</p>

            {/* Comic bubble thing */}
            <div className="absolute -left-4 top-8 h-4 w-4 bg-white border-l-4 border-b-4 border-black" />
          </div>

          {/* Choices */}
          {scene.choices && (
            <div className="flex flex-col gap-3">
              {scene.choices.map((choice, i) => (
                <button
                  key={i}
                  onClick={() => setSceneId(choice.next)}
                  className="border-4 border-black px-4 py-2 text-left hover:bg-black hover:text-white transition-none"
                >
                  {choice.text}
                </button>
              ))}
            </div>
          )}

          {/* Restart*/}
          {scene.isFinal && (
            <button
              onClick={() => setSceneId(1)}
              className="mt-6 border-4 border-black px-4 py-2 hover:bg-black hover:text-white transition-none w-fit"
            >
              START OVER
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
