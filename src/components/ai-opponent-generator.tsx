"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createStrategicOpponent, type StrategicOpponentInput } from "@/ai/flows/ai-strategic-opponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Wand2 } from "lucide-react";

const formSchema = z.object({
  environmentDescription: z.string().min(10, "Please describe the environment in more detail."),
  availableWeapons: z.string().min(10, "Please list some available weapons."),
  opponentSkills: z.string().min(10, "Please describe the opponent's skills."),
});

type FormValues = z.infer<typeof formSchema>;

const defaultValues = {
  environmentDescription: "A multi-level factory with moving platforms, a central acid pit, and explosive barrels.",
  availableWeapons: "- Shotgun: high recoil, wide spread.\n- Rocket Launcher: slow projectile, large explosion, high self-knockback.\n- Grenade Launcher: bouncy projectiles, timed explosion.",
  opponentSkills: "- Can perform short dashes.\n- Tries to stay on high ground.\n- Prioritizes targets with low health.",
};

export function AiOpponentGenerator() {
  const [strategy, setStrategy] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setStrategy(null);

    const input: StrategicOpponentInput = {
      ...data,
      availableWeapons: data.availableWeapons.split('\n').map(w => w.replace('-', '').trim()).filter(Boolean),
      opponentSkills: data.opponentSkills.split('\n').map(s => s.replace('-', '').trim()).filter(Boolean),
    };

    try {
      const result = await createStrategicOpponent(input);
      setStrategy(result.strategy);
    } catch (error) {
      console.error("Error generating strategy:", error);
      toast({
        title: "Error",
        description: "Failed to generate AI strategy. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-generator" className="py-20 md:py-24 bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Strategic AI Generator</h2>
          <p className="mt-2 text-lg text-muted-foreground">Use AI to design intelligent opponents that exploit the game's physics.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Opponent Profile</CardTitle>
              <CardDescription>Define the parameters for your AI opponent.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="environmentDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Environment Description</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="e.g., A multi-level factory..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="availableWeapons"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Weapons (one per line)</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="- Shotgun: high recoil..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="opponentSkills"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Opponent Skills (one per line)</FormLabel>
                        <FormControl>
                          <Textarea rows={4} placeholder="- Can perform dashes..." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isLoading} className="w-full font-bold">
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Wand2 className="mr-2 h-4 w-4" />
                    )}
                    Generate Strategy
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="sticky top-24">
            <Card className="min-h-[400px]">
              <CardHeader>
                <CardTitle className="font-headline">Generated AI Strategy</CardTitle>
                <CardDescription>The AI's combat plan will appear here.</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="flex items-center justify-center h-64">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  </div>
                )}
                {strategy && (
                  <div className="text-sm md:text-base max-w-none text-foreground leading-relaxed">
                    <p className="whitespace-pre-wrap font-body">{strategy}</p>
                  </div>
                )}
                {!isLoading && !strategy && (
                  <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
                    <Wand2 className="h-16 w-16 mb-4" />
                    <p>Fill out the profile and click generate to see the AI magic!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
