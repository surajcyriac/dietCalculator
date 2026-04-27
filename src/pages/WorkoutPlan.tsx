import React from "react";
import { ArrowLeft, PlayCircle, Timer, Activity, Flame, Dumbbell } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";

const workoutData = {
  theme: "gym",
  color_scheme: {
    mode: "dark",
    primary: "#FF4D4D",
    secondary: "#121212",
    accent: "#FFA726",
    text: "#FFFFFF",
  },
  goal: "Hypertrophy and Strength Focus",
  experience_level: "Intermediate",
  days_per_week: "4",
  session_duration: "60",
  split_type: "Upper/Lower Split",
  weekly_plan: [
    {
      day: "Day 1",
      focus: "Upper Body (Strength)",
      estimated_duration: "60",
      exercises: [
        { name: "Barbell Bench Press", sets: "4", reps: "5-8", rest_seconds: "180", muscle_group: "Chest", type: "compound", video_query: "barbell bench press form guide" },
        { name: "Pull-Ups", sets: "3", reps: "6-10", rest_seconds: "120", muscle_group: "Back", type: "compound", video_query: "how to do a proper pull up" },
        { name: "Seated Overhead Dumbbell Press", sets: "3", reps: "8-10", rest_seconds: "120", muscle_group: "Shoulders", type: "compound", video_query: "seated dumbbell overhead press form" },
        { name: "Cable Rows", sets: "3", reps: "10-12", rest_seconds: "90", muscle_group: "Back", type: "compound", video_query: "seated cable row back exercise" },
        { name: "Dumbbell Lateral Raises", sets: "3", reps: "12-15", rest_seconds: "60", muscle_group: "Shoulders", type: "isolation", video_query: "strict dumbbell lateral raise form" },
        { name: "Tricep Rope Pushdowns", sets: "3", reps: "10-15", rest_seconds: "60", muscle_group: "Triceps", type: "isolation", video_query: "cable tricep rope pushdown" },
        { name: "Incline Dumbbell Bicep Curls", sets: "3", reps: "10-12", rest_seconds: "60", muscle_group: "Biceps", type: "isolation", video_query: "incline dumbbell bicep curl form" }
      ],
      cardio: { included: true, type: "Incline Treadmill Walk", intensity: "low", duration_minutes: "10", notes: "Cool-down to promote recovery." }
    },
    {
      day: "Day 2",
      focus: "Lower Body (Strength)",
      estimated_duration: "60",
      exercises: [
        { name: "Barbell Back Squat", sets: "4", reps: "5-8", rest_seconds: "180", muscle_group: "Legs", type: "compound", video_query: "barbell back squat technique" },
        { name: "Romanian Deadlift (RDL)", sets: "3", reps: "8-10", rest_seconds: "120", muscle_group: "Hamstrings", type: "compound", video_query: "romanian deadlift rdl form tutorial" },
        { name: "Leg Press", sets: "3", reps: "10-12", rest_seconds: "120", muscle_group: "Legs", type: "compound", video_query: "machine leg press foot placement" },
        { name: "Lying Leg Curls", sets: "3", reps: "12-15", rest_seconds: "90", muscle_group: "Hamstrings", type: "isolation", video_query: "lying machine leg curl execution" },
        { name: "Standing Calf Raises", sets: "4", reps: "15-20", rest_seconds: "60", muscle_group: "Calves", type: "isolation", video_query: "smith machine standing calf raise" },
        { name: "Hanging Leg Raises", sets: "3", reps: "10-15", rest_seconds: "60", muscle_group: "Core", type: "isolation", video_query: "hanging leg raises abs workout" }
      ],
      cardio: { included: false, type: "", intensity: "low", duration_minutes: "0", notes: "" }
    },
    {
      day: "Day 3",
      focus: "Upper Body (Hypertrophy)",
      estimated_duration: "60",
      exercises: [
        { name: "Incline Dumbbell Bench Press", sets: "4", reps: "8-12", rest_seconds: "120", muscle_group: "Chest", type: "compound", video_query: "incline dumbbell press 30 degrees" },
        { name: "Lat Pulldowns", sets: "4", reps: "10-12", rest_seconds: "90", muscle_group: "Back", type: "compound", video_query: "wide grip lat pulldown form" },
        { name: "Chest Fly Machine (Pec Deck)", sets: "3", reps: "12-15", rest_seconds: "60", muscle_group: "Chest", type: "isolation", video_query: "pec deck machine chest fly" },
        { name: "Dumbbell Arnold Press", sets: "3", reps: "10-12", rest_seconds: "90", muscle_group: "Shoulders", type: "compound", video_query: "arnold dumbbell press shoulder exercise" },
        { name: "Cable Face Pulls", sets: "3", reps: "15-20", rest_seconds: "60", muscle_group: "Shoulders", type: "isolation", video_query: "proper cable face pull technique" },
        { name: "Dumbbell Hammer Curls", sets: "3", reps: "10-15", rest_seconds: "60", muscle_group: "Biceps", type: "isolation", video_query: "alternating dumbbell hammer curls" },
        { name: "Overhead Cable Tricep Extension", sets: "3", reps: "12-15", rest_seconds: "60", muscle_group: "Triceps", type: "isolation", video_query: "rope overhead cable triceps extension" }
      ],
      cardio: { included: true, type: "Stationary Cycling", intensity: "moderate", duration_minutes: "15", notes: "Steady state to burn extra calories without impacting recovery." }
    },
    {
      day: "Day 4",
      focus: "Lower Body (Hypertrophy)",
      estimated_duration: "60",
      exercises: [
        { name: "Bulgarian Split Squats", sets: "3", reps: "8-12", rest_seconds: "120", muscle_group: "Legs", type: "compound", video_query: "dumbbell bulgarian split squat setup" },
        { name: "Leg Extensions", sets: "3", reps: "12-15", rest_seconds: "90", muscle_group: "Quadriceps", type: "isolation", video_query: "leg extension machine proper form" },
        { name: "Walking Lunges", sets: "3", reps: "10-12", rest_seconds: "90", muscle_group: "Legs", type: "compound", video_query: "dumbbell walking lunges form" },
        { name: "Seated Leg Curls", sets: "3", reps: "12-15", rest_seconds: "90", muscle_group: "Hamstrings", type: "isolation", video_query: "seated machine leg curl exercise" },
        { name: "Seated Calf Raises", sets: "4", reps: "15-20", rest_seconds: "60", muscle_group: "Calves", type: "isolation", video_query: "seated calf raise machine execution" },
        { name: "Plank", sets: "3", reps: "60", rest_seconds: "60", muscle_group: "Core", type: "isolation", video_query: "how to hold a perfect plank" }
      ],
      cardio: { included: false, type: "", intensity: "low", duration_minutes: "0", notes: "" }
    }
  ]
};

const WorkoutPlan = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.workoutData?.workout_plan;

  const currentWorkoutData = data || workoutData;

  // Fallback if accessed directly without state, though we provide the default hardcoded one as fallback here
  // Alternatively we could navigate back, but for demo purposes, fallback is fine.
  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: currentWorkoutData.color_scheme.secondary, color: currentWorkoutData.color_scheme.text }}>
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-[#333333] shadow-md" style={{ backgroundColor: 'rgba(18, 18, 18, 0.9)', backdropFilter: 'blur(10px)' }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="h-5 w-5" style={{ color: currentWorkoutData.color_scheme.text }} />
            <span className="font-semibold" style={{ color: currentWorkoutData.color_scheme.text }}>Back to App</span>
          </Link>
          <div className="flex items-center gap-3">
            <Dumbbell className="h-6 w-6" style={{ color: currentWorkoutData.color_scheme.primary }} />
            <h1 className="text-xl font-bold uppercase tracking-wider" style={{ color: currentWorkoutData.color_scheme.text }}>
              Power<span style={{ color: currentWorkoutData.color_scheme.primary }}>Forge</span>
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-10 px-4">
        {/* Overview Section */}
        <div className="mb-12 text-center fade-in">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4 tracking-tight" style={{ color: currentWorkoutData.color_scheme.primary }}>
            {currentWorkoutData.goal}
          </h2>
          <p className="text-lg opacity-80 max-w-2xl mx-auto mb-8">
            This routine is tailored to maximize your potential. Embrace the grind, trust the process, and push past your limits.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ backgroundColor: '#1E1E1E', border: `1px solid ${currentWorkoutData.color_scheme.primary}33` }}>
              <Activity className="h-5 w-5" style={{ color: currentWorkoutData.color_scheme.accent }} />
              <span className="font-semibold">{currentWorkoutData.experience_level} Level</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ backgroundColor: '#1E1E1E', border: `1px solid ${currentWorkoutData.color_scheme.primary}33` }}>
              <Dumbbell className="h-5 w-5" style={{ color: currentWorkoutData.color_scheme.accent }} />
              <span className="font-semibold">{currentWorkoutData.split_type}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ backgroundColor: '#1E1E1E', border: `1px solid ${currentWorkoutData.color_scheme.primary}33` }}>
              <Timer className="h-5 w-5" style={{ color: currentWorkoutData.color_scheme.accent }} />
              <span className="font-semibold">{currentWorkoutData.days_per_week} Days / {currentWorkoutData.session_duration} Min</span>
            </div>
          </div>
        </div>

        {/* Weekly Plan */}
        <div className="space-y-12">
          {currentWorkoutData.weekly_plan.map((dayPlan: any, index: number) => (
            <div key={index} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#1A1A1A', border: '1px solid #333' }}>
              <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between border-b" style={{ borderColor: '#333', backgroundColor: '#222' }}>
                <div>
                  <h3 className="text-2xl font-bold uppercase tracking-wide flex items-center gap-3">
                    <span style={{ color: currentWorkoutData.color_scheme.primary }}>{dayPlan.day}</span>
                    <span style={{ color: '#555' }}>//</span>
                    <span>{dayPlan.focus}</span>
                  </h3>
                </div>
                <div className="mt-4 md:mt-0 flex items-center gap-2 opacity-80 text-sm font-semibold">
                  <Timer className="h-4 w-4" /> Est. {dayPlan.estimated_duration} MIN
                </div>
              </div>

              <div className="p-6 md:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="uppercase text-xs font-bold tracking-wider opacity-60 border-b" style={{ borderColor: '#333' }}>
                        <th className="pb-4 pl-2">Exercise</th>
                        <th className="pb-4 text-center">Muscle</th>
                        <th className="pb-4 text-center">Sets × Reps</th>
                        <th className="pb-4 text-center">Rest</th>
                        <th className="pb-4 text-right pr-2">Learn</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dayPlan.exercises && dayPlan.exercises.map((ex: any, exIdx: number) => (
                        <tr key={exIdx} className="group border-b last:border-0 hover:bg-[#2A2A2A] transition-colors" style={{ borderColor: '#333' }}>
                          <td className="py-5 pl-2">
                            <div className="font-semibold text-lg">{ex.name}</div>
                            <div className="text-xs mt-1 uppercase tracking-wider font-bold opacity-70 flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ex.type === 'compound' ? currentWorkoutData.color_scheme.primary : currentWorkoutData.color_scheme.accent }}></div>
                              {ex.type}
                            </div>
                          </td>
                          <td className="py-5 text-center">
                            <span className="px-3 py-1 text-xs font-bold rounded-full bg-[#333]">{ex.muscle_group}</span>
                          </td>
                          <td className="py-5 text-center font-mono text-lg font-bold">
                            {ex.sets} <span className="opacity-50 text-sm mx-1">×</span> {ex.reps}
                          </td>
                          <td className="py-5 text-center font-mono opacity-80">
                            {ex.rest_seconds}s
                          </td>
                          <td className="py-5 text-right pr-2">
                            <a 
                              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(ex.video_query)}`} 
                              target="_blank" 
                              rel="noreferrer"
                              className="inline-flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors"
                            >
                              <PlayCircle className="h-6 w-6" style={{ color: currentWorkoutData.color_scheme.primary }} />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {dayPlan.cardio && dayPlan.cardio.included && (
                  <div className="mt-8 p-4 rounded-xl flex items-start gap-4" style={{ backgroundColor: '#222', borderLeft: `4px solid ${currentWorkoutData.color_scheme.accent}` }}>
                    <Flame className="h-6 w-6 mt-1" style={{ color: currentWorkoutData.color_scheme.accent }} />
                    <div>
                      <h4 className="font-bold text-lg uppercase mb-1">Cardio: {dayPlan.cardio.type}</h4>
                      <p className="opacity-80 mb-2">
                        {dayPlan.cardio.duration_minutes} minutes • Intensity: <span className="uppercase font-bold">{dayPlan.cardio.intensity}</span>
                      </p>
                      {dayPlan.cardio.notes && <p className="text-sm opacity-60 italic">{dayPlan.cardio.notes}</p>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default WorkoutPlan;
