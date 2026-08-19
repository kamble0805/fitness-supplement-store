import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageSquare } from 'lucide-react';
import { addLead, getCmsData } from '../services/storeDb';
import type { ContactMethod, ExperienceLevel } from '../types/store';

interface RecommendationWizardProps {
  navigate: (path: string) => void;
}

export const RecommendationWizard: React.FC<RecommendationWizardProps> = ({ navigate }) => {
  const [step, setStep] = useState(1);

  // Form Fields State
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  const [selectedGoal, setSelectedGoal] = useState<string>('BUILD MUSCLE');

  const [interests, setInterests] = useState<string[]>([]);
  const [budget, setBudget] = useState('₹3000 - ₹5000');
  const [experience, setExperience] = useState<ExperienceLevel>('Beginner');
  const [message, setMessage] = useState('');
  const [preferredContact, setPreferredContact] = useState<ContactMethod>('WhatsApp');

  const [submittedLeadId, setSubmittedLeadId] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');

  const cmsData = getCmsData();

  const handleInterestToggle = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleNextStep = () => {
    if (step === 1 && (!name || !mobile)) {
      alert('Please fill in your Name and Mobile Number to proceed.');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create lead in local storage CRM
    const newLead = addLead({
      name,
      mobile,
      email,
      age: age || undefined,
      goal: selectedGoal,
      interest: interests.length > 0 ? interests.join(', ') : 'Whey Protein',
      experienceLevel: experience,
      budget: budget || undefined,
      message: message || `User seeks expert coaching to support their goal: ${selectedGoal}.`,
      preferredContact,
      source: 'RECOMMENDATION_FORM'
    });

    setSubmittedLeadId(newLead.id);

    // Build WhatsApp direct message link
    const waNum = cmsData.settings.whatsappNumber.replace(/[^0-9]/g, '');
    const waText = `Hi, I just submitted my *Fitness Goal Profile* on your website (ID: ${newLead.id}).\n\n*Name:* ${name}\n*Training Goal:* ${selectedGoal}\n*Experience:* ${experience}\n*Interested Products:* ${interests.join(', ') || 'Whey Protein'}\n*Budget:* ${budget}\n\nPlease recommend the best stack for me!`;
    setWhatsappLink(`https://wa.me/${waNum}?text=${encodeURIComponent(waText)}`);
    setStep(6); // Success Step
  };

  const goalsOptions = [
    { name: 'BUILD MUSCLE', desc: 'Gain hypertrophy, lean mass, and support protein synthesis.', icon: '💪' },
    { name: 'LOSE FAT', desc: 'Cut excess body fat, preserve muscle tissue, and boost metabolism.', icon: '🔥' },
    { name: 'STRENGTH', desc: 'Increase raw muscle output, power lifting capability, and ATP recovery.', icon: '🏋️‍♂️' },
    { name: 'ENDURANCE', desc: 'Fuel cardiovascular training, delay fatigue, and load clean glycogen.', icon: '🏃‍♂️' },
    { name: 'RECOVERY', desc: 'Reduce muscular soreness, repair fibers, and hydrate mid-session.', icon: '⚡' },
    { name: 'GENERAL WELLNESS', desc: 'Fill micronutrient gaps, boost daily immunity and cellular health.', icon: '🌱' }
  ];

  const productInterests = [
    'Whey Protein',
    'Creatine',
    'Pre Workout',
    'Mass Gainer',
    'Peanut Butter',
    'Vitamins',
    'Energy Drinks',
    'Recovery BCAAs',
    'Protein Bars'
  ];

  return (
    <div className="bg-brand-black min-h-[90vh] text-white flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-xl bg-brand-charcoal border border-brand-border p-8 rounded-none shadow-2xl relative">

        {/* Back link */}
        {step < 6 && (
          <button
            onClick={() => {
              if (step > 1) handlePrevStep();
              else navigate('/');
            }}
            className="flex items-center space-x-2 text-[10px] font-black tracking-widest text-brand-grey hover:text-white mb-6 uppercase"
          >
            <ArrowLeft size={12} />
            <span>{step > 1 ? `BACK TO STEP ${step - 1}` : 'CANCEL WIZARD'}</span>
          </button>
        )}

        {/* Step indicators */}
        {step < 6 && (
          <div className="flex items-center justify-between mb-8">
            <div className="flex space-x-1 w-full mr-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 transition-all ${s <= step ? 'bg-brand-neon' : 'bg-brand-border'
                    }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-black text-brand-grey tracking-wider uppercase shrink-0">
              STEP {step} OF 5
            </span>
          </div>
        )}

        {/* STEP 1: PERSONAL DETAILS */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">LET\'S START WITH YOU</h2>
            <p className="text-xs text-brand-grey mb-6">Enter your contact details so our advisor can reach out with your curated product profile.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">FULL NAME *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">MOBILE NUMBER (WHATSAPP PREFERRED) *</label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">EMAIL (OPTIONAL)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                    placeholder="e.g. john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">AGE (OPTIONAL)</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans"
                    placeholder="e.g. 25"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleNextStep}
              className="w-full bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 mt-8 shadow-[0_0_10px_rgba(124,255,59,0.2)]"
            >
              <span>CONTINUE WIZARD</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* STEP 2: FIT GOAL */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">WHAT IS YOUR PRIMARY GOAL?</h2>
            <p className="text-xs text-brand-grey mb-6">Select the primary athletic target you are training to achieve.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-1">
              {goalsOptions.map((goal) => (
                <div
                  key={goal.name}
                  onClick={() => setSelectedGoal(goal.name)}
                  className={`border p-4 cursor-pointer flex flex-col justify-between transition-all ${selectedGoal === goal.name
                      ? 'border-brand-neon bg-brand-neon/5'
                      : 'border-brand-border bg-brand-black hover:border-brand-grey'
                    }`}
                >
                  <span className="text-2xl mb-2">{goal.icon}</span>
                  <div>
                    <h4 className="text-xs font-black tracking-wider text-white uppercase">{goal.name}</h4>
                    <p className="text-[10px] text-brand-grey mt-1 leading-normal">{goal.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevStep}
                className="w-1/2 bg-transparent border border-brand-border hover:border-brand-grey text-brand-grey hover:text-white font-bold text-xs py-3.5 tracking-widest uppercase transition-all"
              >
                PREVIOUS
              </button>
              <button
                onClick={handleNextStep}
                className="w-1/2 bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_10px_rgba(124,255,59,0.2)]"
              >
                <span>NEXT STEP</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: INTERESTS */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">WHICH FORMULAS INTEREST YOU?</h2>
            <p className="text-xs text-brand-grey mb-6">Select the types of supplements you would like to include in your stack.</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {productInterests.map((interest) => {
                const isSelected = interests.includes(interest);
                return (
                  <div
                    key={interest}
                    onClick={() => handleInterestToggle(interest)}
                    className={`border p-3 cursor-pointer text-center select-none transition-all ${isSelected
                        ? 'border-brand-neon bg-brand-neon/5 text-brand-neon'
                        : 'border-brand-border bg-brand-black text-brand-grey hover:text-white'
                      }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider block">{interest}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevStep}
                className="w-1/2 bg-transparent border border-brand-border hover:border-brand-grey text-brand-grey hover:text-white font-bold text-xs py-3.5 tracking-widest uppercase transition-all"
              >
                PREVIOUS
              </button>
              <button
                onClick={handleNextStep}
                className="w-1/2 bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_10px_rgba(124,255,59,0.2)]"
              >
                <span>NEXT STEP</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: BUDGET & EXPERIENCE */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">EXPERIENCE & BUDGET</h2>
            <p className="text-xs text-brand-grey mb-6">Help us understand your bodybuilding background and spending preferences.</p>

            <div className="space-y-6">
              {/* Experience level */}
              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-3">YOUR CURRENT FITNESS EXPERIENCE</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setExperience(level)}
                      className={`py-3 text-xs font-bold border tracking-wider uppercase transition-all ${experience === level
                          ? 'border-brand-neon bg-brand-neon/5 text-brand-neon'
                          : 'border-brand-border bg-brand-black text-brand-grey hover:text-white font-sans'
                        }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget range */}
              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-3">MONTHLY BUDGET (APPROXIMATE)</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Under ₹3000', '₹3000 - ₹5000', 'No bar'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setBudget(opt)}
                      className={`py-3 text-xs font-bold border tracking-wider uppercase transition-all ${budget === opt
                          ? 'border-brand-neon bg-brand-neon/5 text-brand-neon'
                          : 'border-brand-border bg-brand-black text-brand-grey hover:text-white font-sans'
                        }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handlePrevStep}
                className="w-1/2 bg-transparent border border-brand-border hover:border-brand-grey text-brand-grey hover:text-white font-bold text-xs py-3.5 tracking-widest uppercase transition-all"
              >
                PREVIOUS
              </button>
              <button
                onClick={handleNextStep}
                className="w-1/2 bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_10px_rgba(124,255,59,0.2)]"
              >
                <span>NEXT STEP</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: MESSAGE & PREFERRED CONTACT */}
        {step === 5 && (
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">ANY EXTRA DETAILS?</h2>
            <p className="text-xs text-brand-grey mb-6 font-medium">Add any pre-existing health conditions or specify flavor preferences.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-1.5">SPECIAL REQUIREMENT MESSAGE</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-brand-black border border-brand-border px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-neon font-sans resize-none"
                  placeholder="e.g. I have lactose sensitivity. Need pure whey isolates only."
                />
              </div>

              <div>
                <label className="block text-[10px] font-black tracking-widest text-brand-grey uppercase mb-2">PREFERRED CONTACT METHOD</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['WhatsApp', 'Phone Call', 'Email'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPreferredContact(method)}
                      className={`py-3 text-xs font-bold border tracking-wider uppercase transition-all ${preferredContact === method
                          ? 'border-brand-neon bg-brand-neon/5 text-brand-neon'
                          : 'border-brand-border bg-brand-black text-brand-grey hover:text-white font-sans'
                        }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                type="button"
                onClick={handlePrevStep}
                className="w-1/2 bg-transparent border border-brand-border hover:border-brand-grey text-brand-grey hover:text-white font-bold text-xs py-3.5 tracking-widest uppercase transition-all"
              >
                PREVIOUS
              </button>
              <button
                type="submit"
                className="w-1/2 bg-brand-neon text-black font-black text-xs py-3.5 tracking-widest uppercase hover:bg-brand-neonHover transition-all flex items-center justify-center space-x-2 shadow-[0_0_12px_rgba(124,255,59,0.3)] hover:shadow-[0_0_22px_rgba(124,255,59,0.6)]"
              >
                <span>GET RECOMMENDATION</span>
                <CheckCircle2 size={14} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 6: SUCCESS PANEL */}
        {step === 6 && (
          <div className="text-center py-8 flex flex-col items-center">
            <div className="p-4 bg-brand-neon/5 border border-brand-neon/20 rounded-full mb-4 text-brand-neon">
              <CheckCircle2 size={56} className="animate-bounce" />
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tight">REQUEST REGISTERED</h2>
            <p className="text-xs text-brand-neon font-black tracking-widest mt-1 uppercase font-sans">PROFILE CODE: {submittedLeadId}</p>
            <p className="text-sm text-brand-grey mt-3 max-w-sm mx-auto leading-relaxed">
              Your fitness profile has been registered in our admin CRM. A certified trainer will review your details and connect shortly.
            </p>

            <div className="w-full space-y-3 mt-8 border-t border-brand-border pt-6">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-[#25D366] text-white font-black text-xs py-3.5 tracking-widest uppercase hover:bg-[#20ba56] transition-all shadow-md"
              >
                <MessageSquare size={16} />
                <span>CHAT LIVE WITH AN ADVISOR</span>
              </a>

              <button
                onClick={() => navigate('/')}
                className="w-full bg-brand-black border border-brand-border text-brand-grey hover:text-white font-bold text-xs py-3.5 tracking-widest uppercase transition-all"
              >
                RETURN TO HOMEPAGE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
