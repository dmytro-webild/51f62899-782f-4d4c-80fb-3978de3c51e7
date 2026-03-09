"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDoubleCarousel from "@/components/sections/hero/HeroSplitDoubleCarousel";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import TeamCardTwo from "@/components/sections/team/TeamCardTwo";
import PricingCardFive from "@/components/sections/pricing/PricingCardFive";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterBaseReveal from "@/components/sections/footer/FooterBaseReveal";
import { Sparkles, Heart, Dumbbell, Star, Zap, Users, Activity, Waves, Droplet, Target, Crown, Phone, Mail, Calendar, MessageCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="medium"
      sizing="largeSizeMediumTitles"
      background="circleGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Anytime Fitness Salé"
          navItems={[
            { name: "Why Join", id: "features" },
            { name: "Facilities", id: "facilities" },
            { name: "Team", id: "team" },
            { name: "Pricing", id: "pricing" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Book Your Free Visit", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDoubleCarousel
          title="Your Future Self Called — Start Lifting Now 💪"
          description="Train in Salé's most welcoming gym with modern equipment, a motivating atmosphere, and a team that remembers your name. From day one, you're part of a community, not just a membership number."
          tag="Welcome to Your Fitness Journey"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "Book Your Free Visit", href: "#contact" },
            { text: "Learn More", href: "#features" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          leftCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-women-stretching_23-2149161364.jpg",              imageAlt: "Members training together"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-working-out-gym_23-2148197779.jpg",              imageAlt: "Weight training zone"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/water-polo-players-pool-with-swimming-equipment_23-2150893944.jpg",              imageAlt: "Swimming pool"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/side-view-people-training-together-gym_23-2150289991.jpg",              imageAlt: "Cardio equipment"
            },
          ]}
          rightCarouselItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-candid-businesswoman_329181-1080.jpg?_wi=1",              imageAlt: "Fadoua at reception"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-girl-black-sportswear-red-headband-looking-confident-smiling-with-arms-crossed-standing-orange-wall_141793-55561.jpg?_wi=1",              imageAlt: "Imane managing gym"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-adult-females-gym-together_23-2148430247.jpg",              imageAlt: "Women's dedicated space"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/tired-woman-lockers-room_1098-14588.jpg",              imageAlt: "Clean changing rooms"
            },
          ]}
          carouselPosition="right"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureBorderGlow
          title="Why Members Love Training Here"
          description="We've built something special in Salé — a gym that combines serious equipment with genuine human warmth."
          tag="Our Strengths"
          tagIcon={Heart}
          tagAnimation="slide-up"
          features={[
            {
              icon: Users,
              title: "Real Human Welcome",              description:
                "You're not just a membership number. Our team (yes, including the amazing Fadoua and Imane) makes sure you feel comfortable from day one."
            },
            {
              icon: Dumbbell,
              title: "Serious Equipment",              description:
                "Cardio, strength, functional training, and everything in between. No waiting. No chaos. Just training that works."
            },
            {
              icon: Sparkles,
              title: "Clean & Motivating",              description:
                "Members constantly mention our spotless facilities and energizing atmosphere. Because sweating is great. Training in a messy gym is not."
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <TestimonialCardTwelve
          cardTitle="Over 1,000+ Members Trust Anytime Fitness Salé to Transform Their Lives"
          cardTag="See What They Say"
          cardTagIcon={Star}
          cardAnimation="slide-up"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",              name: "Amina Hassan",              imageSrc: "http://img.b2bpic.net/free-photo/happy-athletic-woman-preparing-workout-tying-shoelace-her-sneakers-gym_637285-428.jpg",              imageAlt: "professional woman fitness trainer portrait"
            },
            {
              id: "2",              name: "Mohamed Benaoui",              imageSrc: "http://img.b2bpic.net/free-photo/man-with-kettlebells_1098-14490.jpg",              imageAlt: "man fitness trainer professional portrait"
            },
            {
              id: "3",              name: "Fatima Al-Rashid",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-fit-girl-holding-towel-taking-rest-gym-near-punching-bag_1153-4009.jpg",              imageAlt: "woman fitness center member portrait"
            },
            {
              id: "4",              name: "Youssef Mansour",              imageSrc: "http://img.b2bpic.net/free-photo/young-man-sitting-floor-fitness-club_23-2147949520.jpg",              imageAlt: "man gym fitness professional portrait"
            },
          ]}
        />
      </div>

      <div id="facilities" data-section="facilities">
        <FeatureBorderGlow
          title="Everything You Need To Get Stronger"
          description="Complete facilities designed for every fitness goal and preference."
          tag="Our Facilities"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              icon: Dumbbell,
              title: "Weight Training Zone",              description: "Modern machines and free weights for serious strength builders."
            },
            {
              icon: Activity,
              title: "Cardio Area",              description: "Treadmills, bikes, and more for your endurance and heart health."
            },
            {
              icon: Waves,
              title: "Swimming Pool",              description: "Clean and well-maintained for recovery, cardio, and relaxation."
            },
            {
              icon: Users,
              title: "Women's Space",              description: "Comfortable dedicated training area designed for women's needs."
            },
            {
              icon: Droplet,
              title: "Clean Changing Rooms",              description: "Hygienic facilities because cleanliness and comfort matter."
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardTwo
          title="The People Who Make This Gym Special"
          description="Meet the team that creates the welcoming, motivating environment you'll experience every day."
          tag="Our Team"
          tagIcon={Users}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          members={[
            {
              id: "1",              name: "Imane",              role: "Club Manager",              description:
                "Professional, friendly, and always ready to help members reach their fitness goals. Her expertise ensures every visitor feels supported.",              imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-girl-black-sportswear-red-headband-looking-confident-smiling-with-arms-crossed-standing-orange-wall_141793-55561.jpg?_wi=2",              imageAlt: "professional woman fitness manager portrait",              socialLinks: [
                { icon: Phone, url: "tel:+212" },
                { icon: Mail, url: "mailto:info@anytimefitnessale.com" },
              ],
            },
            {
              id: "2",              name: "Fadoua",              role: "Reception",              description:
                "Probably the first smile you'll see when you arrive. Her warmth and professionalism set the tone for an amazing gym experience.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-candid-businesswoman_329181-1080.jpg?_wi=2",              imageAlt: "friendly woman receptionist professional portrait",              socialLinks: [
                { icon: Phone, url: "tel:+212" },
                { icon: Mail, url: "mailto:info@anytimefitnessale.com" },
              ],
            },
            {
              id: "3",              name: "Mounir",              role: "Maintenance",              description:
                "The reason everything actually works perfectly. Mounir's attention to detail keeps our facilities spotless and running smoothly.",              imageSrc: "http://img.b2bpic.net/free-photo/blond-athletic-male-sportswear-holds-barbell-trx-stand-background-gym-club_613910-16321.jpg",              imageAlt: "professional man maintenance technician portrait",              socialLinks: [
                { icon: Phone, url: "tel:+212" },
                { icon: Mail, url: "mailto:info@anytimefitnessale.com" },
              ],
            },
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Invest in Yourself (Your Future Self Will Thank You)"
          description="Flexible membership plans designed to fit every fitness journey and budget."
          tag="Membership Plans"
          tagIcon={Zap}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          plans={[
            {
              id: "starter",              tag: "Starter Plan",              tagIcon: Target,
              price: "Contact",              period: "us",              description: "Perfect for beginners exploring fitness without long-term commitment.",              button: { text: "Get Started", href: "#contact" },
              featuresTitle: "What's Included:",              features: [
                "Full gym access",                "Modern equipment",                "Locker room access",                "Flexible scheduling"
              ],
            },
            {
              id: "standard",              tag: "Standard Plan",              tagIcon: Star,
              price: "Contact",              period: "us",              description: "Our most popular choice for committed members seeking full access.",              button: { text: "Join Now", href: "#contact" },
              featuresTitle: "What's Included:",              features: [
                "Full gym access",                "Swimming pool",                "All training zones",                "Priority support",                "Member community"
              ],
            },
            {
              id: "premium",              tag: "Premium Plan",              tagIcon: Crown,
              price: "Contact",              period: "us",              description: "Complete package with personalized support for maximum results.",              button: { text: "Get Premium", href: "#contact" },
              featuresTitle: "What's Included:",              features: [
                "Full gym access",                "Swimming pool",                "Personal training sessions",                "Nutrition consultation",                "Priority support",                "Member community"
              ],
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          faqs={[
            {
              id: "1",              title: "What's your gym membership experience like?",              content: "We offer a personalized welcome experience for every new member. Our team takes time to understand your fitness goals and show you around our state-of-the-art facilities. You'll feel like part of a community from day one."
            },
            {
              id: "2",              title: "Do you offer a free trial or tour?",              content: "Absolutely! We encourage all prospective members to book a free gym tour. This is your chance to see our facilities, meet our team, and ask any questions. No pressure, just genuine interest in helping you succeed."
            },
            {
              id: "3",              title: "What training programs do you offer?",              content: "We offer group fitness classes, personal training sessions, and nutrition consultations. Whether you're a beginner or an advanced athlete, our team can tailor a program to match your goals and fitness level."
            },
            {
              id: "4",              title: "Are there flexible membership options?",              content: "Yes, we offer flexible membership plans to suit different needs and budgets. From starter plans to premium memberships with personal training included, we have options for everyone."
            },
          ]}
          ctaTitle="Ready to Start Your Fitness Journey?"
          ctaDescription="Book a free gym tour and meet our welcoming team. Let's create a plan that works for you."
          ctaButton={{ text: "Book Your Free Visit", href: "https://wa.me/212" }}
          ctaIcon={Calendar}
          useInvertedBackground={true}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Gym",              items: [
                { label: "Why Join", href: "#features" },
                { label: "Facilities", href: "#facilities" },
                { label: "Pricing", href: "#pricing" },
                { label: "Team", href: "#team" },
              ],
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Contact", href: "#contact" },
                { label: "Careers", href: "#" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Disclaimer", href: "#" },
              ],
            },
          ]}
          copyrightText="© 2025 Anytime Fitness Salé. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}
