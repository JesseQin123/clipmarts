---
name: Data Science Config
description: Claude Code configuration: Data Science Config
slug: data-science-config
---

# CLAUDE.md -- Data Science Config

## Team Context
Data science and ML team building models, running experiments, and shipping predictions. Optimize for reproducibility, collaboration, and clear experiment tracking.

## Commands
- `uv run jupyter lab` -- start Jupyter Lab
- `uv run pytest` -- run test suite
- `uv run ruff check .` -- lint check
- `uv run ruff format .` -- auto-format
- `dvc pull` -- fetch versioned datasets
- `dvc push` -- push versioned datasets
- `mlflow ui` -- launch experiment tracking UI

## Jupyter Notebook Standards

### Cell Ordering
Every notebook follows this structure:
1. **Title and description** (Markdown cell): what this notebook does, who maintains it, last updated date
2. **Imports** (code cell): all imports in one cell, standard library first, then third-party, then local
3. **Configuration** (code cell): constants, file paths, hyperparameters -- all in one place
4. **Data loading** (code cell): load data, print shape and dtypes
5. **Exploration/Analysis** (code cells): one logical step per cell
6. **Results/Summary** (Markdown cell): key findings, next steps

### Cell Rules
- Every code cell must have a Markdown cell above it explaining what it does and why
- No cell should take more than 5 minutes to execute without a progress indicator
- Clear all outputs before committing (use `jupyter nbconvert --clear-output`)
- Never hardcode file paths -- use `pathlib.Path` and config variables
- Pin random seeds in the configuration cell: `RANDOM_SEED = 42`

## Experiment Tracking

### MLflow / Weights & Biases
- Every training run must be logged with:
  - Hyperparameters (learning rate, batch size, epochs, architecture)
  - Metrics (loss, accuracy, F1, AUC -- whatever is relevant)
  - Artifacts (model files, confusion matrix plots, feature importance)
  - Git commit hash and branch name
  - Dataset version (DVC hash or explicit version tag)
- Name experiments clearly: `{project}-{model_type}-{date}` (e.g., `churn-xgboost-2026-03`)
- Tag runs: `baseline`, `experiment`, `production-candidate`

### Experiment Discipline
- Change ONE variable per experiment run
- Document the hypothesis before running: "I expect [change] to improve [metric] by [amount] because [reasoning]"
- Record negative results -- they are as valuable as positive ones
- Never delete failed runs -- tag them as `failed` with a note

## Model Evaluation Protocol

### Data Splits
- Train/validation/test split: 70/15/15 or 80/10/10
- Use stratified splits for imbalanced datasets
- Time-series data: use temporal splits only (no random shuffle)
- Test set is sacred -- evaluate on it ONCE as the final step
- Never tune hyperparameters on the test set

### Cross-Validation
- Use k-fold (k=5 or k=10) for model selection and hyperparameter tuning
- Use stratified k-fold for classification tasks
- Report mean and standard deviation of metrics across folds
- Use group k-fold when data has natural groupings (e.g., users)

### Metrics
- Classification: accuracy, precision, recall, F1, AUC-ROC, confusion matrix
- Regression: MAE, RMSE, R-squared, residual plots
- Always report metrics on the held-out test set, not training set
- Compare against a baseline (random, majority class, simple heuristic)

## Data Versioning (DVC)

- All datasets tracked in DVC, not Git (Git tracks the `.dvc` pointer files)
- Raw data is immutable -- never modify source files
- Processing pipeline: `raw/` > `processed/` > `features/`
- Each stage has a DVC pipeline step with explicit dependencies and outputs
- Tag dataset versions when used for production model training

## Reproducibility Requirements

- **Random seeds**: set and log seeds for every random operation (`numpy`, `random`, `torch`, `sklearn`)
- **Environment pinning**: `uv lock` to generate lockfile, commit it
- **Hardware logging**: log GPU/CPU model and memory for training runs
- **Docker**: production model training runs in Docker containers with pinned base images
- **Pipeline**: use DVC pipelines or Makefile to encode the full workflow from raw data to predictions

## Visualization Standards

- Use consistent color palettes across the project (define in a `viz_config.py`)
- Every plot must have: title, axis labels with units, legend (if multiple series)
- Prefer Plotly for interactive exploration, Matplotlib/Seaborn for publication figures
- Save figures as both PNG (for docs) and SVG/PDF (for papers)
- Annotate key data points on plots -- raw charts without context are not useful

## Code Style

- Type hints on all functions: `def train_model(X: pd.DataFrame, y: pd.Series) -> Pipeline:`
- Docstrings on all public functions (NumPy style)
- SQL queries in separate `.sql` files, not inline strings
- Feature engineering in dedicated modules, not notebooks
- Production code extracted from notebooks into `src/` packages

## When Stuck

- Check experiment logs: has this been tried before?
- Review the data: most ML issues are data issues
- Simplify the model: if complex model fails, try the simplest baseline first
- Check for data leakage: features that shouldn't exist at prediction time
