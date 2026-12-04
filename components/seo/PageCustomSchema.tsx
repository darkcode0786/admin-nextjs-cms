"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";

export default function PageCustomSchema() {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const [schema, setSchema] = useState<Record<string, unknown> | null>(null);

  useEffect(() => {
    let cancel = false;
    fetch(`/api/page-schema?path=${encodeURIComponent(path)}`)
      .then((response) => response.json())
      .then((data) => {
        if (!cancel) setSchema(data.managed ? data.schema || null : null);
      })
      .catch(() => {
        if (!cancel) setSchema(null);
      });
    return () => {
      cancel = true;
    };
  }, [path]);

  if (!schema) return null;
  return <JsonLd data={schema} />;
}
