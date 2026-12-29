# frozen_string_literal: true

# Run after "bundle exec jekyll build". This check makes no network requests.
require 'addressable/uri'
require 'nokogiri'
require 'yaml'

Dir.chdir(File.expand_path('..', __dir__))
origin = YAML.safe_load(File.read('_config.yml', encoding: 'UTF-8')).fetch('url')
pages = {}
errors = []
links = 0

Dir.glob('_site/**/index.html').each do |file|
  next if file.start_with?('_site/admin/')

  path = file.delete_prefix('_site').delete_suffix('index.html')
  pages[path] = Nokogiri::HTML5(File.read(file, encoding: 'UTF-8'), max_errors: 5)
end
abort 'Build the English and Japanese homepages first.' unless pages['/'] && pages['/ja/']

pages.each do |path, doc|
  doc.errors.each { |e| errors << "#{path} #{e.message}" }
  lang = path.start_with?('/ja/') ? 'ja' : 'en'
  errors << "#{path} incorrect language" unless doc.at_css('html')['lang'] == lang
  errors << "#{path} expected one h1" unless doc.css('h1').length == 1
  errors << "#{path} missing image alt text" if doc.at_css('img:not([alt])')
  ids = doc.css('[id]').map { |node| node['id'] }
  errors << "#{path} duplicate IDs" unless ids.uniq == ids

  canonical = doc.at_css('link[rel=canonical]')&.[]('href')
  errors << "#{path} incorrect canonical URL" unless canonical == origin + path
  other = doc.at_css('a.language-switch')&.[]('href')
  if other
    reverse = pages[other]&.at_css('a.language-switch')&.[]('href')
    errors << "#{path} missing return link from #{other}" unless reverse == path
    en, ja = lang == 'en' ? [path, other] : [other, path]
    errors << "#{path} incorrect translation" if en.start_with?('/ja/') || !ja.start_with?('/ja/')
    { 'en' => en, 'ja' => ja, 'x-default' => en }.each do |locale, url|
      alternate = doc.at_css("link[hreflang='#{locale}']")&.[]('href')
      errors << "#{path} incorrect hreflang for #{locale}" unless alternate == origin + url
    end
  elsif !doc.at_css('article.post')
    errors << "#{path} missing language switch"
  elsif doc.at_css('link[hreflang]')
    errors << "#{path} translation metadata on an unpaired post"
  end

  doc.css('a[href], img[src], script[src], link[rel=stylesheet], link[rel=icon]').each do |node|
    ref = Addressable::URI.parse(node['href'] || node['src'])
    next if ref.scheme || ref.host

    links += 1
    target = Addressable::URI.parse(path).join(ref)
    dest = Addressable::URI.unencode(target.path)
    file = "_site#{dest}"
    file += '/index.html' if File.directory?(file)
    errors << "#{path} missing #{dest}" unless File.file?(file)
    next unless pages[dest] && target.fragment

    id = Addressable::URI.unencode(target.fragment)
    errors << "#{path} missing anchor #{target}" unless pages[dest].at_xpath('//*[@id=$id]', nil, id: id)
  end
end

abort errors.uniq.join("\n") unless errors.empty?
puts "Checked #{pages.size} pages and #{links} local links and assets."
