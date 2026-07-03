"use client";
import { getPublications } from "@/lib/bookStorage";
import { PublishFormValues } from "@/types/bookForm";
import { formatDate } from "@/utils/formatDate";
import { useState } from "react";

export default function Home() {
  const [publicationsData, setPublicationsData] = useState<PublishFormValues[]>(
    () => {
      return getPublications();
    },
  );
  return (
    <main className="font-sans font-black">
      <p>一覧ページ</p>

      <ul>
        {publicationsData.map((item, index) => (
          <li key={item.title} className="flex gap-2">
            <p>{index + 1}</p>
            <p>{item.title}</p>
            <p>{item.genre}</p>
            <p>{formatDate(item.releaseDate)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
