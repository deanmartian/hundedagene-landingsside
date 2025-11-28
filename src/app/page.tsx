"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, BookOpen, Smile, Gift, Star, Sparkles, DogIcon as Dog, Users, Menu, X } from "lucide-react";
import Image from "next/image";
import Script from "next/script";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Structured data for SEO
  const bookStructuredData = {
    "@context": "https://schema.org",
    "@type": "Book",
    "name": "Hundedagene",
    "author": {
      "@type": "Person",
      "name": "Reidun Kristine Vålberg"
    },
    "description": "Er det mulig å bli lykkeligere med en hund enn med en mann? Hundedagene er en varm og humoristisk feelgood-roman om Andrine – snart peppermø, håpløs romantiker og litt for komfortabel på jenterommet hos mamma og pappa – og den lille hunden Pysa, som snur livet hennes på hodet.",
    "genre": "Feelgood-roman",
    "inLanguage": "no",
    "image": "https://ugc.same-assets.com/Lfj83MUQ17whcGoHpzVqybDGBgsZSbGS.jpeg",
    "publisher": {
      "@type": "Organization",
      "name": "Forfatterskolen"
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Structured Data for SEO */}
      <Script
        id="book-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookStructuredData) }}
      />

      <div className="min-h-screen bg-white">
        {/* 1. STICKY TOPPMENY */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-foreground">Hundedagene</div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("om-boken")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Om boken
              </button>
              <button
                onClick={() => scrollToSection("utdrag")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Utdrag
              </button>
              <button
                onClick={() => scrollToSection("forfatteren")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Forfatteren
              </button>
              <Button
                onClick={() => scrollToSection("kjop")}
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                Kjøp boken
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-3 border-t border-border pt-4">
              <button
                onClick={() => scrollToSection("om-boken")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left py-2"
              >
                Om boken
              </button>
              <button
                onClick={() => scrollToSection("utdrag")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left py-2"
              >
                Utdrag
              </button>
              <button
                onClick={() => scrollToSection("forfatteren")}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors text-left py-2"
              >
                Forfatteren
              </button>
              <Button
                onClick={() => scrollToSection("kjop")}
                size="sm"
                className="bg-primary hover:bg-primary/90 w-full"
              >
                Kjøp boken
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* 2. HERO-SEKSJON */}
      <section className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Venstre kolonne - Tekst */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-accent rounded-full">
              <span className="text-sm font-semibold text-accent-foreground">Ny feelgood-roman</span>
            </div>

            <h1 className="heading-1 text-foreground leading-tight">
              Er det mulig å bli lykkeligere med en hund enn med en mann?
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed">
              <em>Hundedagene</em> er en varm og humoristisk feelgood-roman om Andrine – snart peppermø,
              håpløs romantiker og litt for komfortabel på jenterommet hos mamma og pappa – og den lille
              hunden Pysa, som snur livet hennes på hodet.
            </p>

            <div className="space-y-3">
              <p className="font-semibold text-foreground">Passer for deg som:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Du elsker feelgood, romantikk og hverdagsdrama</span>
                </li>
                <li className="flex items-start gap-3">
                  <Smile className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Du ler av både kaos, dater og hunder med stor personlighet</span>
                </li>
                <li className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Du trenger en lettlest bok som gir deg et skikkelig pusterom</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("kjop")}
                className="bg-primary hover:bg-primary/90 text-lg px-8"
              >
                Kjøp boken nå
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("utdrag")}
                className="text-lg px-8"
              >
                Les et utdrag
              </Button>
            </div>
          </div>

          {/* Høyre kolonne - Bokcover */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-md">
              <div className="relative aspect-[3/4] rounded-lg shadow-2xl overflow-hidden bg-gradient-to-br from-blue-100 via-blue-50 to-orange-100">
                <Image
                  src="https://ugc.same-assets.com/Lfj83MUQ17whcGoHpzVqybDGBgsZSbGS.jpeg"
                  alt="Hundedagene - bokcover av Reidun Kristine Vålberg"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              {/* Subtle shadow effect */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gradient-to-b from-gray-300/50 to-transparent blur-xl rounded-full" />
            </div>
            <p className="mt-8 text-sm text-muted-foreground">Innbundet feelgood-roman</p>
          </div>
        </div>
      </section>

      {/* 3. OM BOKEN */}
      <section id="om-boken" className="section-container bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="heading-2 text-foreground">Om <em>Hundedagene</em></h2>

          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
            <p className="text-lg leading-relaxed">
              Andrine, snart peppermø, lever et selvopptatt og bekymringsfritt liv på jenterommet hos foreldrene.
              Hun er håpløs romantiker, og i motsetning til sine to søsken – en hjertekirurg og en forretningsadvokat –
              er hennes eneste ambisjon å finne den perfekte mannen.
            </p>

            <p className="text-lg leading-relaxed">
              På reisebyrået hvor hun jobber, blir hun sjekket opp av Martin. Endelig! Andrine tror hun har funnet
              målet i livet. Men verken mannen eller forholdet lever opp til drømmene hennes.
            </p>

            <p className="text-lg leading-relaxed">
              Så kommer Pysa – den lille hunden med den store personligheten – overraskende inn i livet hennes,
              og tilværelsen tar en uventet vending.
            </p>

            <p className="text-xl font-semibold text-foreground italic mt-8">
              Dette er historien om å finne seg selv – midt i kaoset av kjærlighet, forventninger og hundehår på sofaen.
            </p>
          </div>

          <div className="pt-6">
            <Button
              size="lg"
              onClick={() => scrollToSection("kjop")}
              className="bg-primary hover:bg-primary/90"
            >
              Jeg vil ha denne boken
            </Button>
          </div>
        </div>
      </section>

      {/* 4. DERFOR VIL DU ELSKE HUNDEDAGENE */}
      <section className="section-container">
        <div className="text-center mb-12">
          <h2 className="heading-2 text-foreground">Derfor vil du elske <em>Hundedagene</em></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Smile className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Varm humor og hverdagsdrama</h3>
            <p className="text-muted-foreground">
              Små og store katastrofer i livet til Andrine – gjenkjennelig, pinlig og veldig morsomt.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Romantikk med overraskelser</h3>
            <p className="text-muted-foreground">
              Det blir både håpløse dater, knuste illusjoner og muligheten for ekte kjærlighet.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <Dog className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">En hund med hovedrolle</h3>
            <p className="text-muted-foreground">
              Pysa er ikke bare et kjæledyr – hun er katalysatoren som tvinger Andrine til å endre seg.
            </p>
          </Card>

          <Card className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Perfekt «koblebok»</h3>
            <p className="text-muted-foreground">
              Lettlest, sjarmerende og perfekt til sofaen, hytta, ferien – eller som gave til en hundeelsker.
            </p>
          </Card>
        </div>
      </section>

      {/* 5. MØT ANDRINE - OG PYSA */}
      <section className="section-container bg-gradient-to-b from-blue-50/50 to-white">
        <div className="text-center mb-12">
          <h2 className="heading-2 text-foreground">Møt Andrine – og Pysa</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Andrine */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Andrine</h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Andrine bor fortsatt hjemme på jenterommet, omgitt av rosa gardiner og drømmer om den store
              kjærligheten. Mens søsknene hennes redder liv og inngår millionavtaler, er hennes største
              ambisjon å finne Mr. Right.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Når Martin dukker opp på reisebyrået, ser hun lyset i tunnelen. Endelig! Men drømmen om det
              perfekte forholdet matcher ikke virkeligheten – og Andrine må innse at livet kanskje ikke
              blir slik hun hadde planlagt.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Med hverdagen full av pinlige øyeblikk, misforståelser og en stadig økende følelse av å ikke
              strekke til, står Andrine ved et veiskille. Er det på tide å slutte å sammenligne seg med andre
              – og begynne å leve sitt eget liv?
            </p>
          </div>

          {/* Pysa */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Dog className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Pysa</h3>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Liten, ludden og full av personlighet – Pysa er hunden som forandrer alt. Hun kommer uventet
              inn i Andrines liv, og med seg bringer hun kaos, sjarm og en helt ny hverdag.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Pysa har sine egne meninger om alt: når det er tid for tur, hva som er verdt å bjeffe på, og
              hvem Andrine burde bruke tid med. Hun skaper trøbbel på de mest upassende tidspunktene, men
              åpner samtidig døren for nye bekjentskaper, uventede vennskap og følelser Andrine ikke visste
              hun hadde.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Med Pysa ved sin side tvinges Andrine ut av komfortsonen – og kanskje oppdager hun at
              lykke ikke alltid kommer i den pakken hun forventet.
            </p>

            <p className="text-lg font-semibold text-foreground italic mt-6">
              Kanskje er det ikke alltid mannen som redder dagen – kanskje er det hunden.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FOR HVEM PASSER BOKEN */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 text-foreground text-center mb-12">Passer perfekt for deg som...</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                liker serier og bøker som <em>Britt-Marie var her</em>, <em>En mann ved navn Ove</em> eller norsk feelgood
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                vil lese om en hovedperson som både irriterer og sjarmerer deg
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                elsker historier med hunder som viktige karakterer
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                vil ha en varm, lettlest bok å slappe av med etter en lang dag
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                trenger en koselig gave til en venninne, mamma eller kollega
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-lg text-muted-foreground">
                leter etter en feelgood-opplevelse full av latter og varme
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LES ET LITE UTDRAG */}
      <section id="utdrag" className="section-container bg-gradient-to-b from-orange-50/30 to-blue-50/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 text-foreground text-center mb-12">Les et lite utdrag</h2>

          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-2">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed italic">
                «Andrine, du er snart 30. Har du ikke tenkt på fremtiden?» spurte mamma, mens hun ryddet
                frokosten av bordet.
              </p>

              <p className="text-muted-foreground leading-relaxed italic">
                Andrine så opp fra telefonen. Selvfølgelig hadde hun tenkt på fremtiden. Hver eneste dag.
                Problemet var bare at fremtiden så annerledes ut for henne enn for resten av familien.
                Mens søster Kristine jobbet 80-timers uker som hjertekirurg og bror Andreas forhandlet
                millionavtaler før frokost, satt hun på reisebyrået og drømte om romantiske storbyferie r –
                helst med en kjekk mann ved sin side.
              </p>

              <p className="text-muted-foreground leading-relaxed italic">
                «Jeg har tenkt på fremtiden,» sa hun forsiktig. «Jeg tenker på den hele tiden.»
              </p>

              <p className="text-muted-foreground leading-relaxed italic">
                «Men fortsatt ingen kjæreste? Ingen planer?»
              </p>

              <p className="text-muted-foreground leading-relaxed italic">
                Før Andrine rakk å svare, hørte hun det. Et lite bjeff fra gangen. Så et til.
                Hun så forvirret på mamma. «Har vi fått hund?»
              </p>

              <p className="text-muted-foreground leading-relaxed italic">
                Det var da livet hennes endret seg for alltid.
              </p>
            </div>
          </Card>

          <div className="text-center mt-8">
            <Button
              size="lg"
              onClick={() => scrollToSection("kjop")}
              className="bg-primary hover:bg-primary/90"
            >
              Jeg vil lese mer
            </Button>
          </div>
        </div>
      </section>

      {/* 8. OM FORFATTEREN */}
      <section id="forfatteren" className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="heading-2 text-foreground text-center mb-12">Om Reidun Kristine Vålberg</h2>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="flex justify-center">
              <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-lg bg-gradient-to-br from-blue-100 to-orange-100">
                <Image
                  src="https://ugc.same-assets.com/SHiepPIoomybPOdjpDYS_NX2jZxm2d3t.jpeg"
                  alt="Reidun Kristine Vålberg - forfatter"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Reidun Kristine Vålberg (f. 1962) bor i Kongsvinger, hvor hun deler hverdagen med familie,
                venner og en vedvarende kjærlighet til gode historier.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                <em>Hundedagene</em> er hennes første feelgood-roman, og den er skrevet med varme, humor og
                en god porsjon gjenkjennelig hverdagsdrama. Inspirasjonen kommer fra observasjoner av livet
                rundt henne – små øyeblikk, store følelser, og ikke minst hunder som forandrer alt.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                «Jeg elsker å skrive om mennesker som søker sin plass i verden, som gjør feil, som ler av
                seg selv – og som til slutt finner ut at lykke ofte kommer fra helt uventede steder,»
                forteller hun.
              </p>

              <p className="text-lg font-semibold text-foreground italic mt-6">
                «Jeg håper at <em>Hundedagene</em> vil gi leserne både latter, varme og kanskje et lite
                spark til å tørre å velge annerledes.»
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. AVSLUTTENDE CTA */}
      <section id="kjop" className="section-container bg-gradient-to-br from-blue-100 via-blue-50 to-orange-50">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="heading-2 text-foreground">
            Klar for å forelske deg i Pysa – og kanskje litt i Andrine også?
          </h2>

          <p className="text-xl text-muted-foreground leading-relaxed">
            Bestill <em>Hundedagene</em> i dag, og få en feelgood-opplevelse full av kaos, kjærlighet,
            hundehår og håp.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg px-10"
            >
              <Gift className="w-5 h-5 mr-2" />
              Kjøp boken nå
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-10 border-2"
            >
              <Heart className="w-5 h-5 mr-2" />
              Gi bort i gave
            </Button>
          </div>

          <p className="text-sm text-muted-foreground pt-4">
            Trykk på knappen for å gå til nettbokhandel / bestillingsside
          </p>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-secondary/20 border-t border-border">
        <div className="section-container py-12">
          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2">Hundedagene</h3>
              <p className="text-sm text-muted-foreground">av Reidun Kristine Vålberg</p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <Image
                src="https://ugc.same-assets.com/p3cHLFr12DGCF1efjEQ7SjMYxYGSPsH7.png"
                alt="Forfatterskolen"
                width={200}
                height={80}
                className="opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>

            <div className="flex flex-col md:items-end gap-3">
              <div className="flex flex-wrap justify-center md:justify-end gap-4 text-sm">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Personvern
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Kontakt
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  Kjøpsvilkår
                </a>
              </div>
              <p className="text-xs text-muted-foreground">
                © 2025 Reidun Kristine Vålberg. Alle rettigheter forbeholdt.
              </p>
            </div>
          </div>

          {/* Laget av kreditt */}
          <div className="mt-8 pt-6 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              Laget av{" "}
              <a
                href="mailto:sven.inge@forfatterskolen.no"
                className="text-primary hover:underline font-medium"
              >
                Sven Inge Henningsen
              </a>
              {" "}- Forfatterskolen
            </p>
          </div>
        </div>
      </footer>
      </div>
    </>
  );
}
