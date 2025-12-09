# Feature Map & Pooling Visualizer

Interactive educational tool for visualizing how pooling layers work in Convolutional Neural Networks (CNNs). This React application demonstrates the mathematical and spatial reduction effects of Max Pooling and Average Pooling operations.

## 🚀 Features

- **Interactive Visualization**: Watch the sliding window traverse the input feature map in real-time.
- **Customizable Parameters**:
  - **Input Size**: Choose between 4x4, 5x5, and 6x6 grids.
  - **Pooling Type**: Switch between **Max Pooling** (taking the maximum value) and **Average Pooling** (taking the mean).
  - **Filter Size**: Toggle between 2x2 and 3x3 kernels.
  - **Stride**: Adjust the step size (1 or 2) to see how it affects the output dimension.
- **Real-time Math**: Displays the formula `Output = ⌊(Input - Filter) / Stride⌋ + 1` with live values.
- **Animation Controls**: Play, pause, and reset the visualization to study the process at your own pace.
- **Responsive Design**: Built with a modern, dark-themed UI using Tailwind CSS.

## 🛠️ Tech Stack

- **[React](https://react.dev/)**: UI Library
- **[Vite](https://vitejs.dev/)**: Build tool and development server
- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)**: For smooth layout animations and sliding window effects
- **[Lucide React](https://lucide.dev/)**: For beautiful icons

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SudoAnirudh/feature_map_size_reduction.git
   cd feature_map_size_reduction
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal).

## 🧠 How It Works

This tool helps visualizes two key concepts in Deep Learning:

1.  **Pooling Operation**:
    - **Max Pooling**: Selects the pixel with the highest value in the current window. This preserves the most prominent features.
    - **Average Pooling**: Calculates the average of all pixels in the window. This smooths out the image.

2.  **Dimensionality Reduction**:
    The tool demonstrates how the output size is calculated based on the input size ($W_{in}\$), filter size ($F$), and stride ($S$):

    $$
    W_{out} = \lfloor \frac{W_{in} - F}{S} \rfloor + 1
    $$

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
