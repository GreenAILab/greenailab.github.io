GreenAI Lab: ResNet-18 compression benchmark
Data: vision-compression-benchmark.csv
Source: Ugnius Tulaba, Benchmarking Quantization and Pruning on ResNet-18
for CIFAR-10 Image Classification, 45th TScIT (July 2026), Sections 3.4–3.8
and Table 2. https://essay.utwente.nl/essays/110727

Model and data: CIFAR-10-adapted ResNet-18; top-1 accuracy on the
10,000-image CIFAR-10 test set.

Machine: AMD Ryzen 5 7640HS, NVIDIA RTX 4060 Laptop GPU (8 GB), 16 GB
system RAM. Latency is on the CPU, one image at a time (batch size 1),
after 30 warm-up iterations, averaged across 1,000 timed passes.

Disk size: the file written by each method, not the size of parameters
alone. INT8 models use TorchScript; pruned models are saved as complete
model objects to retain changed channel dimensions.

The two empty peak_gpu_memory_mb cells are not applicable: the two
INT8 configurations ran on CPU. An empty cell does not mean zero memory.
The benchmark did not measure electricity or emissions.
