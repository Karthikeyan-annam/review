import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, IndianRupee, TrendingUp, Clock } from "lucide-react";

interface RecommendationCardProps {
  title: string;
  description: string;
  estimatedCost: string;
  valueIncrease: string;
  timeframe: string;
  category: string;
  priority: "high" | "medium" | "low";
}

/**
 * Card component displaying a property improvement recommendation
 */
const RecommendationCard = ({
  title,
  description,
  estimatedCost,
  valueIncrease,
  timeframe,
  category,
  priority,
}: RecommendationCardProps) => {
  const priorityColors = {
    high: "bg-success text-success-foreground",
    medium: "bg-accent text-accent-foreground",
    low: "bg-secondary text-secondary-foreground",
  };

  return (
    <Card variant="elevated" className="group cursor-pointer overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <Badge variant="outline" className="mb-2 text-xs">
              {category}
            </Badge>
            <CardTitle className="text-lg group-hover:text-primary transition-colors">
              {title}
            </CardTitle>
          </div>
          <Badge className={priorityColors[priority]}>
            {priority.charAt(0).toUpperCase() + priority.slice(1)} Impact
          </Badge>
        </div>
        <CardDescription className="text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          {/* Estimated Cost */}
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <IndianRupee className="w-3 h-3" />
              <span>Est. Cost</span>
            </div>
            <p className="font-semibold text-foreground">{estimatedCost}</p>
          </div>

          {/* Value Increase */}
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <TrendingUp className="w-3 h-3" />
              <span>Value ↑</span>
            </div>
            <p className="font-semibold text-success">{valueIncrease}</p>
          </div>

          {/* Timeframe */}
          <div className="space-y-1">
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <Clock className="w-3 h-3" />
              <span>Duration</span>
            </div>
            <p className="font-semibold text-foreground">{timeframe}</p>
          </div>
        </div>

        {/* Learn More Link */}
        <div className="mt-4 flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Learn more</span>
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;
