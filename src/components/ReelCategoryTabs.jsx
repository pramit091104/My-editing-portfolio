import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ReelCategoryTabs = ({ value, onChange, categories }) => (
  <Tabs value={value} onValueChange={onChange} className="mb-6 sm:mb-8">
    <TabsList className="flex justify-start w-full h-auto p-0 gap-1 bg-transparent overflow-x-auto no-scrollbar">
      {categories.map((cat) => (
        <TabsTrigger
          key={cat.key}
          value={cat.key}
          className="shrink-0 px-3.5 py-2 text-sm rounded-lg font-medium text-zinc-400 hover:text-white transition-colors data-[state=active]:bg-violet-600 data-[state=active]:text-white data-[state=active]:shadow-none"
        >
          {cat.label}
        </TabsTrigger>
      ))}
    </TabsList>
  </Tabs>
);

export default ReelCategoryTabs;
