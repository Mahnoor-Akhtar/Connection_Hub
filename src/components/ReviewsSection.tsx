import { motion } from "framer-motion";
import { Star, ThumbsUp, MessageSquare, Quote } from "lucide-react";
import { useNavigate } from "react-router-dom";

const reviews = [
  { student: "Ahmed K.", university: "LUMS", universityId: "lums", program: "BS CS", rating: 5, text: "World-class faculty and research opportunities. The campus culture is incredibly vibrant and supportive.", helpful: 142, date: "2 days ago" },
  { student: "Fatima R.", university: "NUST", universityId: "nust", program: "BE Electrical", rating: 4, text: "Excellent engineering program with great industry connections. Infrastructure is top-notch.", helpful: 98, date: "1 week ago" },
  { student: "Hassan M.", university: "FAST", universityId: "fast", program: "BS AI", rating: 5, text: "Best CS education in Pakistan. The AI program is cutting-edge and faculty are incredibly knowledgeable.", helpful: 76, date: "3 days ago" },
];

const ReviewsSection = () => {
  const navigate = useNavigate();

  return (
    <section id="reviews" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge mb-4 inline-flex">
            <MessageSquare className="w-4 h-4" />
            Student Reviews
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real Reviews from <span className="text-gradient-primary">Real Students</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Honest, verified reviews from students across Pakistan
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.student}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="stat-card relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-accent" />
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star
                    key={si}
                    className={`w-4 h-4 ${si < review.rating ? "fill-secondary text-secondary" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-foreground mb-4 leading-relaxed">{review.text}</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <div className="font-semibold text-foreground text-sm">{review.student}</div>
                  <button
                    onClick={() => navigate(`/university/${review.universityId}`)}
                    className="text-xs text-primary hover:underline"
                  >
                    {review.program} · {review.university}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {review.helpful}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
