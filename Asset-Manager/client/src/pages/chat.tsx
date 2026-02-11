import { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  BarChart3, 
  Table2, 
  Download,
  Share2,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  MoreVertical
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const SAMPLE_CHART_DATA = [
  { name: 'Jan', sales: 4000, leads: 2400 },
  { name: 'Feb', sales: 3000, leads: 1398 },
  { name: 'Mar', sales: 2000, leads: 9800 },
  { name: 'Apr', sales: 2780, leads: 3908 },
  { name: 'May', sales: 1890, leads: 4800 },
  { name: 'Jun', sales: 2390, leads: 3800 },
];

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  type?: 'text' | 'chart' | 'table';
  data?: any;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I've analyzed your 'Sales Data Q1' dataset. I can help you uncover trends, generate charts, or clean specific columns. What would you like to know?",
      type: 'text'
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      let aiMsg: Message;
      
      if (input.toLowerCase().includes("trend") || input.toLowerCase().includes("chart")) {
        aiMsg = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "Here is the sales trend analysis for the first half of the year. There was a significant spike in March due to the new marketing campaign.",
          type: 'chart',
          data: SAMPLE_CHART_DATA
        };
      } else {
        aiMsg = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "I've processed that request. The data shows a 15% increase in customer acquisition cost compared to last quarter. Would you like me to break this down by region?",
          type: 'text'
        };
      }
      
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Sidebar History - Hidden on mobile, visible on lg */}
      <div className="w-64 shrink-0 hidden lg:flex flex-col gap-4 border-r pr-6">
        <Button variant="outline" className="justify-start gap-2 border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary">
          <Sparkles className="size-4" />
          New Chat
        </Button>
        
        <div className="space-y-4">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Today</div>
          <div className="space-y-1">
             <Button variant="ghost" className="w-full justify-start text-sm font-normal truncate">
                Sales Trends Analysis
             </Button>
             <Button variant="ghost" className="w-full justify-start text-sm font-normal truncate">
                Customer Churn Q1
             </Button>
          </div>
          
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Yesterday</div>
          <div className="space-y-1">
             <Button variant="ghost" className="w-full justify-start text-sm font-normal truncate">
                Marketing ROI Report
             </Button>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b bg-muted/30">
          <div className="flex items-center gap-2">
            <Bot className="size-5 text-primary" />
            <span className="font-semibold">AI Data Analyst</span>
            <span className="text-xs text-muted-foreground ml-2">Using gpt-4o model</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
               <Share2 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon">
               <MoreVertical className="size-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-6 max-w-3xl mx-auto pb-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <Avatar className="size-8 border">
                  {msg.role === 'assistant' ? (
                    <div className="bg-primary w-full h-full flex items-center justify-center text-primary-foreground">
                      <Bot className="size-5" />
                    </div>
                  ) : (
                    <AvatarFallback>You</AvatarFallback>
                  )}
                </Avatar>
                
                <div className={`space-y-2 max-w-[85%] ${msg.role === 'user' ? 'items-end flex flex-col' : ''}`}>
                   <div className={`p-4 rounded-2xl ${
                     msg.role === 'user' 
                       ? 'bg-primary text-primary-foreground rounded-br-sm' 
                       : 'bg-secondary rounded-bl-sm'
                   }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                   </div>
                   
                   {msg.type === 'chart' && msg.data && (
                     <Card className="w-full max-w-lg mt-2 border-primary/20">
                       <CardContent className="p-4 pt-6">
                         <div className="h-64 w-full">
                           <ResponsiveContainer width="100%" height="100%">
                             <LineChart data={msg.data}>
                               <CartesianGrid strokeDasharray="3 3" vertical={false} />
                               <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                               <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                               <Tooltip />
                               <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                               <Line type="monotone" dataKey="leads" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                             </LineChart>
                           </ResponsiveContainer>
                         </div>
                         <div className="flex justify-between items-center mt-4 pt-4 border-t">
                            <div className="text-xs text-muted-foreground">Generated from sales_data_q1.csv</div>
                            <Button size="sm" variant="outline" className="h-8">
                               <Download className="mr-2 size-3" />
                               Export Chart
                            </Button>
                         </div>
                       </CardContent>
                     </Card>
                   )}

                   {msg.role === 'assistant' && (
                     <div className="flex items-center gap-2 pl-1">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                           <ThumbsUp className="size-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                           <ThumbsDown className="size-3" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                           <RefreshCw className="size-3" />
                        </Button>
                     </div>
                   )}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-4">
                 <Avatar className="size-8 border">
                    <div className="bg-primary w-full h-full flex items-center justify-center text-primary-foreground">
                      <Bot className="size-5" />
                    </div>
                 </Avatar>
                 <div className="bg-secondary p-4 rounded-2xl rounded-bl-sm flex items-center gap-2">
                    <div className="size-2 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="size-2 bg-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="size-2 bg-foreground/40 rounded-full animate-bounce"></div>
                 </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        <div className="p-4 bg-background border-t">
          <div className="relative max-w-3xl mx-auto">
            <Textarea 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder="Ask about your data (e.g., 'Show me sales by region')"
               className="min-h-[60px] pr-12 resize-none shadow-sm"
            />
            <Button 
              size="icon" 
              className="absolute right-2 bottom-2 size-8 transition-all"
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
            >
              <Send className="size-4" />
            </Button>
          </div>
          <div className="max-w-3xl mx-auto mt-2 flex justify-center gap-2">
            {["Analyze outliers", "Forecast next month", "Summarize columns"].map(suggestion => (
               <button 
                 key={suggestion}
                 onClick={() => setInput(suggestion)}
                 className="text-xs px-2 py-1 bg-secondary hover:bg-secondary/80 rounded-full transition-colors text-muted-foreground"
               >
                 {suggestion}
               </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
