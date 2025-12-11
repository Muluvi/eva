"use client";

import { motion } from "framer-motion";

export function VideoSection() {
  return (
    <section id="videos" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">
            Videos
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Watch Eva's latest music videos and live performances. More content coming soon!
          </p>
        </motion.div>
        {/* Placeholder for video content */}
        <div className="mt-12 text-center text-muted-foreground">
            <p>(Video player will be embedded here)</p>
        </div>
      </div>
    </section>
  );
}
