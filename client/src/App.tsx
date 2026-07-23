import React from 'react';
import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";

import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AmbientPlayer } from "./components/AmbientPlayer";

import { Home } from "./pages/Home";
import { BookShelves } from "./pages/BookShelves";
import { MindsetBlog } from "./pages/MindsetBlog";
import { BookQuiz } from "./pages/BookQuiz";
import { About } from "./pages/About";
import { Disclosure } from "./pages/Disclosure";
import { Contact } from "./pages/Contact";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/books" component={BookShelves} />
      <Route path="/mindset" component={MindsetBlog} />
      <Route path="/quiz" component={BookQuiz} />
      <Route path="/about" component={About} />
      <Route path="/disclosure" component={Disclosure} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-amber-200 selection:text-amber-900">
          <Header />
          <main className="flex-1">
            <Router />
          </main>
          <Footer />
          <AmbientPlayer />
          <Toaster position="top-right" richColors />
        </div>
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export default App;
