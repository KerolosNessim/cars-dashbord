import { ProductsGrid } from "@/components/products/ProductsGrid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
const ProductPage = () => {
  const tabs = [
    {
      day: "friday",
      date: "2026-03-06",
      items: 14,
    },
    {
      day: "thursday",
      date: "2026-03-05",
      items: 35,
    },
    {
      day: "wednesday",
      date: "2026-03-04",
      items: 56,
    },
    {
      day: "tuesday",
      date: "2026-03-03",
      items: 78,
    },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-red-700"> Auction Products</h1>
      </div>
      <Tabs defaultValue={tabs[0].date} className="gap-4">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger
              value={tab.date}
              className="md:px-6 flex flex-col gap-1 items-center data-[state=active]:bg-red-700   data-[state=active]:text-white"
            >
              <span className="text-xs">{tab.day}</span>
              <p className="text-sm font-bold">{tab.date}</p>
              <span className="text-xs">{tab.items} items</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent value={tab.date} className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold">
                {" "}
                {tab.day} {tab.date}
              </p>
              <span className="text-xs">{tab.items} items</span>
            </div>
            <ProductsGrid />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default ProductPage;
