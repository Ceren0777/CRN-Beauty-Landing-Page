def eda_plots(df):
    try:
        plt.style.use('seaborn-whitegrid')
    except Exception:
        try:
            import seaborn
            plt.style.use('seaborn')
        except Exception:
            plt.style.use('default')
import pandas as pd
import numpy as np
from pathlib import Path

p = Path('crn_beauty_secure_content_crm_cleaned.csv')
if not p.exists():
    print('CSV bulunamadı:', p)
    raise SystemExit(1)

df = pd.read_csv(p)
print('Shape:', df.shape)
print('\nHead:\n', df.head().to_string())

missing = df.isna().sum()
missing_pct = 100 * missing / len(df)
missing_report = pd.DataFrame({'missing': missing, 'missing_pct': missing_pct})
print('\nMissing report:\n', missing_report.sort_values('missing', ascending=False).to_string())

cat_cols = df.select_dtypes(include=['object', 'category']).columns.tolist()
for c in cat_cols:
    print(f'\nValue counts for {c}:')
    print(df[c].value_counts(dropna=False).to_string())

print('\nNumeric summary:')
print(df.select_dtypes(include=[np.number]).describe().T)

num_df = df.select_dtypes(include=[np.number])
corr = num_df.corr()
print('\nCorrelation shape:', corr.shape)
print(corr.to_string())
