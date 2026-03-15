import { MenuItms } from "./tipCalculator/components/MenuItms"
import { menuItems } from "./data/db";
import useOrder from "./tipCalculator/hooks/useOrder";
import { OrderContents } from "./tipCalculator/components/OrderContents";

import { TipPorcentageForm } from "./tipCalculator/components/TipPorcentageForm";
import { OrderTotals } from "./tipCalculator/components/OrderTotals";

function TipCalculatorApp() {

  const { addItem, orders, removeItem, tip, setTip, placeOrder } = useOrder()

  return (
    <>
      <header className="bg-cyan-950 py-5">
        <h1 className="text-center text-4xl font-black text-white py-10">Calculadora de Propinas y Consumo</h1>
      </header>

      <main className="max-w-7xl mx-auto py-20 grid md:grid-cols-2">
        <div className="p-5">
          <h2 className="text-4xl font-black">Manú</h2>

          <div className="space-y-3 mt-10">
            {menuItems.map(item => (
              <MenuItms
                key={item.id}
                item={item}
                addItem={addItem}
              />
            ))}
          </div>

        </div>

        <div>


          <div className="border border-dashed border-cyan-800 p-5 rounded-lg space-y-10">
            <OrderContents orders={orders} removeItem={removeItem} />

            <TipPorcentageForm setTip={setTip} tip={tip} />

            <OrderTotals orders={orders} tip={tip} placeOrder={placeOrder} />
          </div>

        </div>

      </main>

    </>
  )
}

export default TipCalculatorApp
