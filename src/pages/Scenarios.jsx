import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, BookOpen, Scale, AlertTriangle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { fetchRights } from '../services/dashboardService';

export default function Scenarios() {
    const [scenarios, setScenarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedScenario, setSelectedScenario] = useState(null);

    useEffect(() => {
        fetchRights()
            .then((data) => {
                // Transform backend data to match frontend shape
                const transformed = data.map(r => ({
                    ...r,
                    rights: typeof r.rightsJson === 'string' ? JSON.parse(r.rightsJson) : (r.rightsJson || []),
                }));
                setScenarios(transformed);
            })
            .catch((err) => console.error('Failed to load scenarios:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <PageTransition>
                <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-saffron-500"></div>
                </div>
            </PageTransition>
        );
    }

    return (
        <PageTransition>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-display font-bold text-gray-800">Know Your Rights</h1>
                    <p className="text-gray-500 mt-1">Real-world scenarios to understand your constitutional rights</p>
                </div>

                {selectedScenario ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6"
                    >
                        <button onClick={() => setSelectedScenario(null)} className="text-sm text-saffron-600 font-medium hover:underline">
                            ← Back to all scenarios
                        </button>

                        <div className="glass-card p-8">
                            <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">{selectedScenario.title}</h2>
                            <p className="text-gray-500 mb-6">{selectedScenario.description}</p>

                            <div className="bg-saffron-50 rounded-xl p-6 mb-6">
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-2 flex items-center gap-2">
                                    <BookOpen size={18} className="text-saffron-500" /> Situation
                                </h3>
                                <p className="text-gray-700">{selectedScenario.situation}</p>
                            </div>

                            <div className="bg-tricolor-green-50 rounded-xl p-6 mb-6">
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <Scale size={18} className="text-tricolor-green-500" /> Your Constitutional Rights
                                </h3>
                                <ul className="space-y-2">
                                    {selectedScenario.rights.map((right, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <Shield size={16} className="text-tricolor-green-500 mt-0.5 flex-shrink-0" />
                                            <span className="text-gray-700">{right}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-blue-50 rounded-xl p-6 mb-6">
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">💡 Legal Guidance</h3>
                                <p className="text-gray-700">{selectedScenario.guidance}</p>
                            </div>

                            <div className="bg-navy-50 rounded-xl p-6">
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">📋 Expected Outcome</h3>
                                <p className="text-gray-700">{selectedScenario.outcome}</p>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {scenarios.map((scenario, i) => (
                            <motion.div
                                key={scenario.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                onClick={() => setSelectedScenario(scenario)}
                                className="glass-card p-6 cursor-pointer hover:shadow-card-hover transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron-400 to-tricolor-green-600 flex items-center justify-center mb-4">
                                    <AlertTriangle size={24} className="text-white" />
                                </div>
                                <h3 className="text-lg font-display font-semibold text-gray-800 mb-2">{scenario.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">{scenario.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {scenario.rights.slice(0, 2).map((right, j) => (
                                        <span key={j} className="badge bg-tricolor-green-100 text-tricolor-green-700 text-[10px]">
                                            {right.split(' - ')[0]}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </PageTransition>
    );
}
