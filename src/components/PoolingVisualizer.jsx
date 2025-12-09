import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, ChevronRight, Calculator } from 'lucide-react';

const PoolingVisualizer = () => {
    const [inputSize, setInputSize] = useState(4);
    const [filterSize, setFilterSize] = useState(2);
    const [stride, setStride] = useState(2);
    const [poolingType, setPoolingType] = useState('max'); // 'max' or 'avg'
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    // Generate random input data
    const [inputData, setInputData] = useState([]);

    useEffect(() => {
        const newData = Array.from({ length: inputSize * inputSize }, () =>
            Math.floor(Math.random() * 9) + 1
        );
        setInputData(newData);
        setCurrentStep(0);
        setIsPlaying(false);
    }, [inputSize]);

    // Calculate steps and output
    const steps = useMemo(() => {
        const s = [];
        const outputDim = Math.floor((inputSize - filterSize) / stride) + 1;

        for (let y = 0; y <= inputSize - filterSize; y += stride) {
            for (let x = 0; x <= inputSize - filterSize; x += stride) {
                s.push({ x, y });
            }
        }
        return { steps: s, outputDim };
    }, [inputSize, filterSize, stride]);

    const outputData = useMemo(() => {
        // Calculate full output based on current config
        // Although we only show up to currentStep
        const out = [];
        steps.steps.forEach(({ x, y }) => {
            let val = 0;
            let values = [];
            for (let fy = 0; fy < filterSize; fy++) {
                for (let fx = 0; fx < filterSize; fx++) {
                    values.push(inputData[(y + fy) * inputSize + (x + fx)] || 0);
                }
            }

            if (poolingType === 'max') {
                val = Math.max(...values);
            } else {
                val = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
            }
            out.push(val);
        });
        return out;
    }, [inputData, steps, filterSize, inputSize, poolingType]);

    useEffect(() => {
        let interval;
        if (isPlaying) {
            interval = setInterval(() => {
                setCurrentStep((prev) => {
                    if (prev >= steps.steps.length) {

                        setIsPlaying(false);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 800);
        }
        return () => clearInterval(interval);
    }, [isPlaying, steps]);

    const currentWindow = steps.steps[Math.min(currentStep, steps.steps.length - 1)];
    const isFinished = currentStep >= steps.steps.length;

    return (
        <div className="flex flex-col gap-8 w-full max-w-6xl mx-auto p-4 font-sans text-slate-100">
            {/* Header controls */}
            <div className="bg-slate-800/50 p-6 rounded-2xl backdrop-blur-sm border border-slate-700 shadow-xl">
                <div className="flex flex-wrap gap-8 justify-center items-center">

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Input Size</label>
                        <div className="flex gap-2">
                            {[4, 5, 6].map(s => (
                                <button
                                    key={s}
                                    onClick={() => setInputSize(s)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${inputSize === s ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    {s}x{s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Pooling</label>
                        <div className="flex gap-1 bg-slate-700 p-1 rounded-lg">
                            {['max', 'avg'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => setPoolingType(t)}
                                    className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${poolingType === t ? 'bg-slate-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                                        }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Stride</label>
                        <div className="flex gap-2">
                            {[1, 2].map(s => (
                                <button
                                    key={s}
                                    onClick={() => setStride(s)}
                                    className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${stride === s ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Filter</label>
                        <div className="flex gap-2">
                            {[2, 3].map(s => (
                                <button
                                    key={s}
                                    onClick={() => setFilterSize(s)}
                                    className={`w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${filterSize === s ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* Main Visualization Area */}
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center min-h-[400px]">

                {/* Input Grid */}
                <div className="relative">
                    <div className="absolute -top-8 left-0 w-full text-center text-slate-400 text-sm font-medium">
                        Input Feature Map ({inputSize}x{inputSize})
                    </div>
                    <div
                        className="grid gap-2 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-2xl relative overflow-hidden"
                        style={{
                            gridTemplateColumns: `repeat(${inputSize}, minmax(0, 1fr))`,
                            width: `${inputSize * 60 + (inputSize - 1) * 8 + 32}px`
                        }}
                    >
                        {inputData.map((val, idx) => {
                            const x = idx % inputSize;
                            const y = Math.floor(idx / inputSize);

                            // Highlight if in current window
                            let inWindow = false;
                            if (currentWindow && !isFinished && currentStep < steps.steps.length) {
                                if (
                                    x >= currentWindow.x &&
                                    x < currentWindow.x + filterSize &&
                                    y >= currentWindow.y &&
                                    y < currentWindow.y + filterSize
                                ) {
                                    inWindow = true;
                                }
                            }

                            return (
                                <motion.div
                                    key={idx}
                                    className={`h-14 w-14 flex items-center justify-center rounded-lg text-xl font-bold transition-colors duration-300 ${inWindow
                                            ? 'bg-blue-500/20 text-blue-200 border-2 border-blue-500'
                                            : 'bg-slate-700/50 text-slate-400 border-2 border-transparent'
                                        }`}
                                >
                                    {val}
                                </motion.div>
                            );
                        })}

                        {/* Sliding Window Overlay */}
                        {!isFinished && currentWindow && (
                            <motion.div
                                className="absolute border-2 border-yellow-400 rounded-xl pointer-events-none shadow-[0_0_15px_rgba(250,204,21,0.3)] z-10"
                                layout
                                initial={false}
                                animate={{
                                    left: 16 + currentWindow.x * (56 + 8), // 16 padding, 56 width, 8 gap
                                    top: 16 + currentWindow.y * (56 + 8),
                                    width: filterSize * 56 + (filterSize - 1) * 8 + 4, // +4 for border adjustment
                                    height: filterSize * 56 + (filterSize - 1) * 8 + 4
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                    </div>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center justify-center text-slate-500">
                    <Calculator className="w-8 h-8 mb-2 opacity-50" />
                    <ChevronRight className="w-12 h-12" />
                    <div className="text-xs mt-2 font-mono bg-slate-900 px-2 py-1 rounded">
                        {poolingType === 'max' ? 'MAX()' : 'AVG()'}
                    </div>
                </div>

                {/* Output Grid */}
                <div className="relative">
                    <div className="absolute -top-8 left-0 w-full text-center text-slate-400 text-sm font-medium">
                        Output Map ({steps.outputDim}x{steps.outputDim})
                    </div>
                    <div
                        className="grid gap-2 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-2xl"
                        style={{
                            gridTemplateColumns: `repeat(${steps.outputDim}, minmax(0, 1fr))`,
                            width: `${steps.outputDim * 60 + (steps.outputDim - 1) * 8 + 32}px`,
                            minHeight: `${steps.outputDim * 60 + (steps.outputDim - 1) * 8 + 32}px`
                        }}
                    >
                        {Array.from({ length: steps.outputDim * steps.outputDim }).map((_, idx) => {
                            const val = outputData[idx];
                            const hasValue = idx < currentStep;

                            // The latest one being added
                            const isNew = idx === currentStep - 1;

                            return (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{
                                        opacity: hasValue ? 1 : 0.1,
                                        scale: hasValue ? 1 : 0.8,
                                        backgroundColor: isNew ? 'rgba(34, 197, 94, 0.2)' : 'rgba(51, 65, 85, 0.5)'
                                    }}
                                    className={`h-14 w-14 flex items-center justify-center rounded-lg text-xl font-bold border-2 ${hasValue ? 'border-emerald-500/50 text-emerald-200' : 'border-slate-700 text-transparent'
                                        }`}
                                >
                                    {hasValue ? val : ''}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

            </div>

            {/* Info & Calculations */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                        Size Reduction Formula
                    </h3>
                    <div className="font-mono text-sm space-y-3 text-slate-300 bg-slate-900/50 p-4 rounded-lg">
                        <div className="flex justify-between border-b border-slate-700 pb-2">
                            <span>Input Work (W_in)</span>
                            <span className="text-blue-400">{inputSize}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700 pb-2">
                            <span>Filter Size (F)</span>
                            <span className="text-emerald-400">{filterSize}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-700 pb-2">
                            <span>Stride (S)</span>
                            <span className="text-purple-400">{stride}</span>
                        </div>
                        <div className="pt-2 text-center text-lg font-bold text-white">
                            Out = ⌊(W_in - F) / S⌋ + 1
                        </div>
                        <div className="text-center text-emerald-300">
                            = ⌊({inputSize} - {filterSize}) / {stride}⌋ + 1 = {steps.outputDim}
                        </div>
                    </div>
                </div>

                <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 flex flex-col justify-center items-center h-full">
                    <div className="flex gap-4">
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-500/20 font-semibold transition-all"
                        >
                            {isPlaying ? <><Pause size={20} /> Pause</> : <><Play size={20} /> Play Animation</>}
                        </button>

                        <button
                            onClick={() => {
                                setCurrentStep(0);
                                setIsPlaying(false);
                            }}
                            className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl font-semibold transition-all"
                        >
                            <RotateCcw size={20} /> Reset
                        </button>
                    </div>
                    <p className="mt-4 text-sm text-slate-400">
                        Current Step: {Math.min(currentStep, steps.steps.length)} / {steps.steps.length}
                    </p>
                </div>
            </div>

        </div>
    );
};

export default PoolingVisualizer;
