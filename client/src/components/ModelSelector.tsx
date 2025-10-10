import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Zap, Brain, Code } from "lucide-react";
import { useState } from "react";

interface Model {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
}

const models: Model[] = [
  {
    id: "gpt-4",
    name: "GPT-4",
    description: "Most capable model",
    icon: <Brain className="h-4 w-4" />,
    badge: "Premium",
  },
  {
    id: "gpt-3.5",
    name: "GPT-3.5 Turbo",
    description: "Fast and efficient",
    icon: <Zap className="h-4 w-4" />,
  },
  {
    id: "codex",
    name: "Codex",
    description: "Specialized for code",
    icon: <Code className="h-4 w-4" />,
  },
];

export default function ModelSelector() {
  const [selected, setSelected] = useState(models[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="gap-2"
          data-testid="button-model-selector"
        >
          {selected.icon}
          <span>{selected.name}</span>
          {selected.badge && (
            <Badge variant="secondary" className="ml-1 h-5">
              {selected.badge}
            </Badge>
          )}
          <ChevronDown className="h-4 w-4 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {models.map((model) => (
          <DropdownMenuItem
            key={model.id}
            onClick={() => {
              setSelected(model);
              console.log("Model selected:", model.id);
            }}
            className="flex items-start gap-3 p-3"
            data-testid={`model-${model.id}`}
          >
            <div className="mt-0.5">{model.icon}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-medium">{model.name}</p>
                {model.badge && (
                  <Badge variant="secondary" className="h-5">
                    {model.badge}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {model.description}
              </p>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
