// src/components/product/ProductTabs/SpecificationsTab.js
/**
 * SpecificationsTab Component
 * Technical specifications table
 */

import { motion } from 'framer-motion';

export default function SpecificationsTab({ product }) {
  const specs = product?.specifications || {};
  const entries = Object.entries(specs);

  // Additional details from product data
  const additionalSpecs = [
    product.material && { key: 'Material', value: product.material },
    product.weight && { key: 'Weight', value: product.weight },
    product.gender && { key: 'Suitable For', value: product.gender.charAt(0).toUpperCase() + product.gender.slice(1) },
    product.ageGroup && { key: 'Age Group', value: product.ageGroup.label },
  ].filter(Boolean);

  const allSpecs = [
    ...entries.map(([key, value]) => ({ key, value })),
    ...additionalSpecs.filter(({ key }) => !entries.find(([k]) => k === key)),
  ];

  if (!allSpecs.length) {
    return (
      <p className="text-gray-500 text-sm text-center py-8">
        No specifications available for this product.
      </p>
    );
  }

  return (
    <div>
      <h3 className="text-base font-bold text-gray-900 mb-4">Technical Specifications</h3>
      <div className="overflow-hidden rounded-2xl border border-gray-100">
        <table className="w-full text-sm">
          <tbody>
            {allSpecs.map(({ key, value }, i) => (
              <motion.tr
                key={key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'} border-b border-gray-100 last:border-0`}
              >
                <td className="px-4 py-3 font-semibold text-gray-700 w-2/5">{key}</td>
                <td className="px-4 py-3 text-gray-600">{value}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product identifiers */}
      <div className="mt-4 p-4 bg-gray-50 rounded-2xl">
        <p className="text-xs text-gray-400">
          <span className="font-semibold">Product ID:</span> {product.id}
        </p>
      </div>
    </div>
  );
}