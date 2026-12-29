# HemaVision v0.5 — Preliminary Performance Benchmark

## Objective

Evaluate HemaVision's resource consumption and prediction response times in a local production environment to inform small-scale deployment.

## Testing Environment

| Specification | Value |
|---|---|
| Physical CPU cores | 4 |
| Logical processors | 8 |
| Host RAM | 11.79 GiB |
| Docker logical processors | 8 |
| Docker available memory | 5.68 GiB |
| Backend | FastAPI, PyTorch, ResNet18 |
| Frontend | React served by Nginx |
| Database | SQLite |
| Inference device | CPU |

## Testing Methodology

Ten images were uploaded manually and sequentially using the local production application. Prediction response times were recorded using browser developer tools, and container resource consumption was recorded using Docker Stats.

Testing was divided into three phases:

| Phase | Time | Duration |
|---|---|---|
| Idle | 14:12:00–14:13:00 | 60 seconds |
| Active predictions | 14:13:00–14:14:17 | 77 seconds |
| Recovery | 14:14:17–14:15:17 | 60 seconds |

During the idle phase, no prediction requests were submitted. During the active phase, ten images were uploaded individually. During the recovery phase, resource consumption was monitored after all predictions were completed.

Terminal formatting characters and mixed text encoding were removed from the recorded CSV file before analysis. Repeated terminal output was retained in the sample averages.

## Benchmark Results

### Prediction Response Times

| Prediction | Response Time |
|---|---:|
| 1 | 328 ms |
| 2 | 282 ms |
| 3 | 236 ms |
| 4 | 228 ms |
| 5 | 238 ms |
| 6 | 239 ms |
| 7 | 220 ms |
| 8 | 282 ms |
| 9 | 255 ms |
| 10 | 251 ms |

### Response Time Summary

| Metric | Result |
|---|---:|
| Total predictions measured | 10 |
| Average response time | 255.9 ms |
| Median response time | 245 ms |
| Minimum response time | 220 ms |
| Maximum response time | 328 ms |

These measurements represent complete API response times, including image upload, preprocessing, model inference, Grad-CAM generation, database insertion, and response transfer. They do not represent model inference time alone.

### Backend Resource Consumption

| Metric | Idle | Active | Recovery |
|---|---:|---:|---:|
| Average CPU usage | 0.19% | 10.34% | 0.18% |
| Peak observed CPU usage | 0.25% | 104.58% | 0.23% |
| Average memory usage | 557.50 MiB | 560.82 MiB | 636.40 MiB |
| Peak observed memory usage | 557.50 MiB | 636.70 MiB | 636.40 MiB |

Docker measures CPU utilization across logical processors. A CPU utilization reading of 100% represents approximately one fully utilized logical processor.

With eight logical processors available, the observed peak backend CPU utilization of 104.58% represents approximately 13.07% of the total available CPU capacity.

### Frontend Resource Consumption

| Metric | Idle | Active | Recovery |
|---|---:|---:|---:|
| Average CPU usage | 0.0015% | 0.077% | 0.00% |
| Peak observed CPU usage | 0.14% | 1.38% | 0.00% |
| Average memory usage | 7.98 MiB | 8.42 MiB | 8.07 MiB |
| Peak observed memory usage | 8.46 MiB | 9.17 MiB | 8.42 MiB |

The frontend container demonstrated minimal resource consumption throughout testing. Nginx serves the compiled React application and forwards API requests to the backend.

React executes within the user's browser; therefore, browser-side resource consumption is not included in these measurements.

### Memory Retention

Backend memory usage increased from 557.50 MiB during the idle phase to 636.40 MiB during the recovery phase.

| Metric | Result |
|---|---:|
| Initial memory usage | 557.50 MiB |
| Post-prediction memory usage | 636.40 MiB |
| Memory increase | 78.90 MiB |
| Percentage increase | 14.15% |

This increase may be attributed to memory allocations retained by Python, PyTorch, and other application dependencies for future use.

The duration of this benchmark is insufficient to determine whether a memory leak exists. Additional long-duration testing would be required to evaluate memory behavior over extended periods.

### Docker Image Sizes

| Docker Image | Disk Usage | Content Size |
|---|---:|---:|
| hemavision-app | 2.42 GB | 568 MB |
| hemavision-web | 112 MB | 33.3 MB |
| Combined total | Approximately 2.53 GB | 601.3 MB |

These measurements do not include additional storage requirements for the trained model checkpoint, persistent SQLite database, Docker build cache, or operating system overhead. Actual disk usage may also differ due to shared image layers.

## Recommended Hosting Configuration

Based on preliminary performance testing, the following hardware configuration is suggested for small-scale research deployment:

| Resource | Recommended Configuration |
|---|---|
| CPU | 4 cores |
| RAM | 8 GB |
| Available disk space | 20 GB |
| Dedicated GPU | Not required |

These recommendations are preliminary estimates and do not represent verified minimum hardware requirements. Performance should be evaluated on the actual hosting machine.

## Benchmark Limitations

- Testing was conducted on a single hosting machine.
- Only ten sequential prediction requests were measured.
- Concurrent prediction requests were not evaluated.
- Maximum user capacity has not been established.
- Long-duration memory behavior has not been evaluated.
- Docker's resource sampling interval may not capture short CPU or memory spikes.
- Average active CPU utilization includes idle time between manual image uploads.
- Browser-side resource consumption was not measured.
- Minimum hardware requirements have not been experimentally established.
- The exact CPU model and uploaded image sizes were not recorded.

## Conclusion

HemaVision v0.5 demonstrated modest container resource consumption and consistent prediction response times within the tested local production environment.

All ten measured prediction requests completed in under 350 milliseconds, with an average response time of 255.9 milliseconds. Peak observed backend memory consumption remained below 650 MiB, while the frontend container consumed less than 10 MiB of memory.

These results provide a preliminary performance baseline for small-scale deployment.

Future performance testing may include automated prediction requests, concurrent load testing, and long-duration memory monitoring as the application develops and research usage increases.

## AI Disclosure

OpenAI's ChatGPT was used to assist in developing the
performance testing methodology, analyzing collected
benchmark data, and organizing the benchmark documentation.

All performance tests were conducted manually using the local HemaVision production environment.
The reported measurements were obtained from actual
application testing and Docker resource monitoring.