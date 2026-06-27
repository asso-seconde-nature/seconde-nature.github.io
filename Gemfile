# frozen_string_literal: true

source 'https://rubygems.org'

# Pin logger < 1.6: Jekyll 3.9.x's Stevenson logger skips super in #initialize,
# so @level_override is never set and logger >= 1.6 (Ruby 3.3+ stdlib) crashes.
gem 'logger', '~> 1.5.3'
# webrick was removed from Ruby's default gems in 3.0+; jekyll serve needs it.
gem 'webrick', '~> 1.8'

group :jekyll_plugins do
  gem 'github-pages'
  gem 'jekyll-octicons'
  gem 'jekyll-avatar'
  gem 'jekyll-youtube'
end

group :development, :test do
  gem 'html-proofer', '~> 4.0'
  gem 'parallel'
  gem 'rake'
  gem 'typhoeus'
end
